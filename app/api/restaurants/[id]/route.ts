import { neon } from '@neondatabase/serverless';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const sql = neon(process.env.DATABASE_URL!);
type RouteContext = { params: Promise<{ id: string }> };

export async function GET(_request: Request, context: RouteContext) {
  const { id: rawId } = await context.params;
  const restaurantId = Number(rawId);
  if (!Number.isInteger(restaurantId) || restaurantId < 1) {
    return Response.json({ error: 'Restaurant not found.' }, { status: 404 });
  }

  const restaurantRows = await sql`
    SELECT name, cuisine, area, image_path AS "imagePath"
    FROM restaurants WHERE id = ${restaurantId} LIMIT 1
  `;
  if (restaurantRows.length === 0) {
    return Response.json({ error: 'Restaurant not found.' }, { status: 404 });
  }

  const summaryRows = await sql`
    SELECT ROUND(AVG(rating)::numeric, 1)::float AS "averageRating",
           COUNT(*)::int AS "totalReviews"
    FROM reviews WHERE restaurant_id = ${restaurantId}
  `;
  const latestRows = await sql`
    SELECT id, rating, comment, reviewer_username AS "reviewerUsername", user_id AS "userId", created_at AS "createdAt"
    FROM reviews WHERE restaurant_id = ${restaurantId}
    ORDER BY created_at DESC, id DESC LIMIT 1
  `;
  const olderReviews = await sql`
    SELECT id, rating, comment, reviewer_username AS "reviewerUsername", user_id AS "userId", created_at AS "createdAt"
    FROM reviews WHERE restaurant_id = ${restaurantId}
    ORDER BY created_at DESC, id DESC OFFSET 1
  `;
  const menuItems = await sql`
    SELECT id, name, category, subcategory, price, is_veg AS "isVeg", image_path AS "imagePath",
      image_credit_url AS "imageCreditUrl",
      COALESCE((SELECT json_agg(json_build_object('id', mr.id, 'reviewerUsername', mr.reviewer_username,
        'rating', mr.rating, 'comment', mr.comment, 'createdAt', mr.created_at) ORDER BY mr.id)
        FROM menu_item_reviews AS mr WHERE mr.menu_item_id = menu_items.id), '[]'::json) AS reviews
    FROM menu_items WHERE restaurant_id = ${restaurantId} ORDER BY category, name
  `;
  const facilityReviews = await sql`
    SELECT category, rating, comment FROM restaurant_facility_reviews
    WHERE restaurant_id = ${restaurantId} ORDER BY id
  `;

  return Response.json({
    ...restaurantRows[0],
    averageRating: summaryRows[0].averageRating,
    totalReviews: summaryRows[0].totalReviews,
    latestReview: latestRows[0] ?? null,
    reviews: olderReviews,
    menuItems,
    facilityReviews,
  });
}
