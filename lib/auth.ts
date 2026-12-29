import { createHash, randomBytes, scrypt as scryptCallback, timingSafeEqual } from 'node:crypto';
import { promisify } from 'node:util';
import { neon } from '@neondatabase/serverless';

export const sql = neon(process.env.DATABASE_URL!);
const scrypt = promisify(scryptCallback);
const SESSION_SECONDS = 60 * 60 * 24 * 30;

export function hashToken(token: string) {
  return createHash('sha256').update(token).digest('hex');
}

export function createRecoveryCode() {
  return randomBytes(8).toString('hex').toUpperCase();
}

export async function hashPassword(password: string, salt = randomBytes(16).toString('hex')) {
  const key = await scrypt(password, salt, 64) as Buffer;
  return { salt, hash: key.toString('hex') };
}

export async function verifyPassword(password: string, salt: string, expected: string) {
  const { hash } = await hashPassword(password, salt);
  const actualBuffer = Buffer.from(hash, 'hex');
  const expectedBuffer = Buffer.from(expected, 'hex');
  return actualBuffer.length === expectedBuffer.length && timingSafeEqual(actualBuffer, expectedBuffer);
}

export function readSessionToken(request: Request) {
  const cookie = request.headers.get('cookie') ?? '';
  return cookie.split(';').map((part) => part.trim()).find((part) => part.startsWith('zomato_session='))?.slice('zomato_session='.length) ?? '';
}

export async function createSession(userId: number, request: Request) {
  const token = randomBytes(32).toString('base64url');
  await sql`INSERT INTO user_sessions (token_hash, user_id, expires_at)
    VALUES (${hashToken(token)}, ${userId}, NOW() + INTERVAL '30 days')`;
  const secure = new URL(request.url).protocol === 'https:' ? '; Secure' : '';
  return `zomato_session=${token}; Path=/; Max-Age=${SESSION_SECONDS}; HttpOnly; SameSite=Lax${secure}`;
}

export async function currentUser(request: Request) {
  const token = readSessionToken(request);
  if (!token) return null;
  const rows = await sql`SELECT u.id, u.name, u.username, u.gender
    FROM user_sessions s JOIN users u ON u.id = s.user_id
    WHERE s.token_hash = ${hashToken(token)} AND s.expires_at > NOW() LIMIT 1`;
  return rows[0] ?? null;
}

export function validPassword(value: unknown): value is string {
  return typeof value === 'string' && value.length >= 10 && value.length <= 200;
}

export function clearSessionCookie(request: Request) {
  const secure = new URL(request.url).protocol === 'https:' ? '; Secure' : '';
  return `zomato_session=; Path=/; Max-Age=0; HttpOnly; SameSite=Lax${secure}`;
}
