import { createRecoveryCode, createSession, hashPassword, hashToken, sql } from '@/lib/auth';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function POST(request: Request) {
  let body: unknown;
  try { body = await request.json(); } catch { return Response.json({ error: 'Request body must be valid JSON.' }, { status: 400 }); }
  if (!body || typeof body !== 'object') return Response.json({ error: 'Request body must be an object.' }, { status: 400 });
  const input = body as Record<string, unknown>;
  const username = typeof input.username === 'string' ? input.username.trim().toLowerCase() : '';
  const recoveryCode = typeof input.recoveryCode === 'string' ? input.recoveryCode.trim().toUpperCase() : '';
  const password = input.password;
  if (!/^[a-z0-9._-]{3,24}$/.test(username)) return Response.json({ error: 'Enter your username.' }, { status: 400 });
  if (!/^[A-F0-9]{16}$/.test(recoveryCode)) return Response.json({ error: 'Enter the 16-character recovery code saved at signup.' }, { status: 400 });
  if (typeof password !== 'string' || password.length < 10 || password.length > 200) return Response.json({ error: 'New password must be at least 10 characters.' }, { status: 400 });
  const rows = await sql`SELECT id FROM users WHERE username = ${username} AND recovery_hash = ${hashToken(recoveryCode)} LIMIT 1`;
  if (!rows.length) return Response.json({ error: 'Username and recovery code did not match.' }, { status: 401 });
  const userId = Number(rows[0].id);
  const credentials = await hashPassword(password);
  const nextRecoveryCode = createRecoveryCode();
  await sql`UPDATE users SET password_salt = ${credentials.salt}, password_hash = ${credentials.hash}, recovery_hash = ${hashToken(nextRecoveryCode)} WHERE id = ${userId}`;
  await sql`DELETE FROM user_sessions WHERE user_id = ${userId}`;
  const cookie = await createSession(userId, request);
  return Response.json({ success: true, recoveryCode: nextRecoveryCode }, { headers: { 'Set-Cookie': cookie } });
}
