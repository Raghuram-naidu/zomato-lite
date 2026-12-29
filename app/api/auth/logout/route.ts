import { clearSessionCookie, hashToken, readSessionToken, sql } from '@/lib/auth';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function POST(request: Request) {
  const token = readSessionToken(request);
  if (token) await sql`DELETE FROM user_sessions WHERE token_hash = ${hashToken(token)}`;
  return Response.json({ success: true }, { headers: { 'Set-Cookie': clearSessionCookie(request) } });
}
