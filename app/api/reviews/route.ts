import { currentUser, sql } from '@/lib/auth';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';


export async function POST(request: Request) {
  const user = await currentUser(request);
  if (!user) return Response.json({ error: 'Please sign up and log in before adding a review.' }, { status: 401 });
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: 'Request body must be valid JSON.' }, { status: 400 });
  }

  if (!body || typeof body !== 'object') {
    return Response.json({ error: 'Request body must be a JSON object.' }, { status: 400 });
  }

  const input = body as Record<string, unknown>;
  const { restaurantId, rating, comment } = input;

  if (!Number.isInteger(rating) || Number(rating) < 1 || Number(rating) > 5) {
    return Response.json({ error: 'Rating must be a whole number from 1 to 5.' }, { status: 400 });
  }

  if (typeof comment !== 'string' || comment.trim().length === 0) {
    return Response.json({ error: 'Comment must not be empty.' }, { status: 400 });
  }

  const id = Number(restaurantId);
  if (!Number.isInteger(id) || id < 1) {
    return Response.json({ error: 'Restaurant does not exist.' }, { status: 400 });
  }

  const restaurants = await sql`SELECT id FROM restaurants WHERE id = ${id} LIMIT 1`;
  if (restaurants.length === 0) {
    return Response.json({ error: 'Restaurant does not exist.' }, { status: 400 });
  }

  const inserted = await sql`
    INSERT INTO reviews (restaurant_id, rating, comment, reviewer_username, user_id)
    VALUES (${id}, ${Number(rating)}, ${comment.trim()}, ${user.username}, ${Number(user.id)})
    RETURNING id
  `;

  return Response.json({ success: true, reviewId: inserted[0].id }, { status: 201 });
}
