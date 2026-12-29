import { currentUser, sql } from '@/lib/auth';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
type RouteContext = { params: Promise<{ id: string }> };

export async function PATCH(request: Request, context: RouteContext) {
  const user = await currentUser(request);
  if (!user) return Response.json({ error: 'Log in to edit your own review.' }, { status: 401 });
  const id = Number((await context.params).id);
  if (!Number.isInteger(id) || id < 1) return Response.json({ error: 'Review not found.' }, { status: 404 });
  let body: unknown;
  try { body = await request.json(); } catch { return Response.json({ error: 'Request body must be valid JSON.' }, { status: 400 }); }
  if (!body || typeof body !== 'object') return Response.json({ error: 'Request body must be an object.' }, { status: 400 });
  const { rating, comment } = body as Record<string, unknown>;
  if (!Number.isInteger(rating) || Number(rating) < 1 || Number(rating) > 5 || typeof comment !== 'string' || !comment.trim()) {
    return Response.json({ error: 'Add a rating from 1 to 5 and a review comment.' }, { status: 400 });
  }
  const rows = await sql`UPDATE reviews SET rating = ${Number(rating)}, comment = ${comment.trim()}
    WHERE id = ${id} AND user_id = ${Number(user.id)} RETURNING id`;
  if (!rows.length) return Response.json({ error: 'You can only edit a review you posted.' }, { status: 403 });
  return Response.json({ success: true });
}

export async function DELETE(_request: Request, context: RouteContext) {
  const user = await currentUser(_request);
  if (!user) return Response.json({ error: 'Log in to delete your own review.' }, { status: 401 });
  const id = Number((await context.params).id);
  if (!Number.isInteger(id) || id < 1) return Response.json({ error: 'Review not found.' }, { status: 404 });
  const rows = await sql`DELETE FROM reviews WHERE id = ${id} AND user_id = ${Number(user.id)} RETURNING id`;
  if (!rows.length) return Response.json({ error: 'You can only delete a review you posted.' }, { status: 403 });
  return Response.json({ success: true });
}
