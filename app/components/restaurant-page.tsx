'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';

type Review = { id: number; rating: number; comment: string; createdAt: string };
type Restaurant = {
  name: string;
  cuisine: string;
  area: string;
  averageRating: number | null;
  totalReviews: number;
  latestReview: Review | null;
  reviews: Review[];
};

function ReviewItem({ review }: { review: Review }) {
  return (
    <article className="review-item">
      <div className="review-item-top">
        <span className="review-stars" aria-label={`${review.rating} out of 5 stars`}>{'★'.repeat(review.rating)}</span>
        <time dateTime={review.createdAt}>{new Date(review.createdAt).toLocaleDateString()}</time>
      </div>
      <p>{review.comment}</p>
    </article>
  );
}

export default function RestaurantPage({ restaurantId }: { restaurantId: string }) {
  const [restaurant, setRestaurant] = useState<Restaurant | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    fetch(`/api/restaurants/${encodeURIComponent(restaurantId)}`)
      .then(async (response) => {
        const result = await response.json();
        if (!response.ok) throw new Error(result.error);
        return result as Restaurant;
      })
      .then((result) => { if (active) setRestaurant(result); })
      .catch((reason: unknown) => { if (active) setError(reason instanceof Error ? reason.message : 'Could not load the restaurant.'); });
    return () => { active = false; };
  }, [restaurantId]);

  if (error) return <main className="shell"><p className="notice" role="alert">{error}</p></main>;
  if (!restaurant) return <main className="shell"><p className="muted">Loading restaurant…</p></main>;

  return (
    <div className="page-wrap">
      <nav className="site-nav" aria-label="Main navigation">
        <Link className="brand-mark" href="/restaurant/1"><span className="brand-dot" />zomato lite</Link>
        <span className="nav-note">A little local love</span>
      </nav>

      <main className="shell restaurant-shell">
        <header className="restaurant-heading">
          <p className="eyebrow">Restaurant · Ludhiana</p>
          <h1>{restaurant.name}</h1>
          <p className="subheading">{restaurant.cuisine} <span aria-hidden="true">·</span> {restaurant.area}</p>
        </header>

        <section className="food-gallery" aria-label="Food at Ludhiana Burrito">
          <figure className="food-photo food-photo-main">
            <Image src="/paneer-burrito.png" alt="Grilled paneer burritos with green chutney and pickled onions" width={1536} height={1024} priority sizes="(max-width: 700px) 100vw, 560px" />
            <figcaption>Paneer burrito, made fresh</figcaption>
          </figure>
          <figure className="food-photo food-photo-side">
            <Image src="/masala-fries.png" alt="Masala fries with green and creamy chutney" width={1254} height={1254} sizes="(max-width: 700px) 42vw, 210px" />
            <figcaption>Masala fries &amp; chutney</figcaption>
          </figure>
        </section>

        <section className="rating-block" aria-label="Restaurant rating">
          <span className="rating-value">{restaurant.averageRating ?? '—'}</span>
          <span className="rating-star" aria-hidden="true">★</span>
          <span className="review-count">{restaurant.totalReviews} {restaurant.totalReviews === 1 ? 'review' : 'reviews'}</span>
        </section>

        {restaurant.latestReview ? (
          <section className="latest-section">
            <p className="eyebrow">Latest review</p>
            <div className="latest-card"><ReviewItem review={restaurant.latestReview} /></div>
          </section>
        ) : (
          <section className="empty-state">
            <h2>Be the first to leave a review</h2>
            <p>Your experience can help someone decide what to order.</p>
          </section>
        )}

        {restaurant.reviews.length > 0 && (
          <section className="older-section">
            <h2>Earlier reviews</h2>
            <div className="review-list">{restaurant.reviews.map((review) => <ReviewItem key={review.id} review={review} />)}</div>
          </section>
        )}

        <Link className="button button-link" href={`/review/${restaurantId}`}>Write a review <span aria-hidden="true">↗</span></Link>
      </main>
      <footer className="site-footer">Good food. Honest reviews. Close to home.</footer>
    </div>
  );
}
