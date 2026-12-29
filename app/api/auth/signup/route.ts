import { createRecoveryCode, createSession, hashPassword, hashToken, sql } from '@/lib/auth';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function POST(request: Request) {
  let body: unknown;
  try { body = await request.json(); } catch { return Response.json({ error: 'Request body must be valid JSON.' }, { status: 400 }); }
  if (!body || typeof body !== 'object') return Response.json({ error: 'Request body must be an object.' }, { status: 400 });
  const input = body as Record<string, unknown>;
  const name = typeof input.name === 'string' ? input.name.trim() : '';
  const gender = typeof input.gender === 'string' ? input.gender.trim() : '';
  const username = typeof input.username === 'string' ? input.username.trim().toLowerCase() : '';
  const password = input.password;
  if (name.length < 2 || name.length > 80) return Response.json({ error: 'Add your name (2 to 80 characters).' }, { status: 400 });
  if (!['Woman', 'Man', 'Non-binary', 'Prefer not to say'].includes(gender)) return Response.json({ error: 'Choose a gender option to continue.' }, { status: 400 });
  if (!/^[a-z0-9._-]{3,24}$/.test(username)) return Response.json({ error: 'Username must be 3 to 24 characters: letters, numbers, dots, underscores, or hyphens.' }, { status: 400 });
  if (typeof password !== 'string' || password.length < 10 || password.length > 200) return Response.json({ error: 'Password must be at least 10 characters.' }, { status: 400 });

  try {
    const credentials = await hashPassword(password);
    const recoveryCode = createRecoveryCode();
    const rows = await sql`INSERT INTO users (name, gender, username, password_salt, password_hash, recovery_hash)
      VALUES (${name}, ${gender}, ${username}, ${credentials.salt}, ${credentials.hash}, ${hashToken(recoveryCode)})
      RETURNING id, name, username, gender`;
    const cookie = await createSession(Number(rows[0].id), request);
    return Response.json({ user: rows[0], recoveryCode }, { status: 201, headers: { 'Set-Cookie': cookie } });
  } catch (error) {
    if (error && typeof error === 'object' && 'code' in error && error.code === '23505') return Response.json({ error: 'That username is already taken. Please try some other username.' }, { status: 409 });
    return Response.json({ error: 'Could not create your account right now.' }, { status: 500 });
  }
}
