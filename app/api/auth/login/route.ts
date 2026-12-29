import { createSession, sql, verifyPassword } from '@/lib/auth';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function POST(request: Request) {
  let body: unknown;
  try { body = await request.json(); } catch { return Response.json({ error: 'Request body must be valid JSON.' }, { status: 400 }); }
  if (!body || typeof body !== 'object') return Response.json({ error: 'Request body must be an object.' }, { status: 400 });
  const input = body as Record<string, unknown>;
  const username = typeof input.username === 'string' ? input.username.trim().toLowerCase() : '';
  const password = typeof input.password === 'string' ? input.password : '';
  const rows = await sql`SELECT id, name, username, gender, password_salt AS salt, password_hash AS hash
    FROM users WHERE username = ${username} LIMIT 1`;
  if (!rows.length || !(await verifyPassword(password, rows[0].salt, rows[0].hash))) return Response.json({ error: 'Username or password is incorrect.' }, { status: 401 });
  const cookie = await createSession(Number(rows[0].id), request);
  return Response.json({ user: { id: rows[0].id, name: rows[0].name, username: rows[0].username, gender: rows[0].gender } }, { headers: { 'Set-Cookie': cookie } });
}
