'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useCallback, useEffect, useState } from 'react';
import FoodGallery from './food-gallery';

type Review = { id: number; rating: number; comment: string; reviewerUsername: string | null; userId: number | null; createdAt: string };
type DishReview = { id: number; reviewerUsername: string; rating: number; comment: string; createdAt: string };
type MenuItem = { id: number; name: string; category: string; subcategory: string; price: number; isVeg: boolean; imagePath: string; imageCreditUrl: string | null; reviews: DishReview[] };
type FacilityReview = { category: string; rating: number; comment: string };
type Restaurant = {
  name: string; cuisine: string; area: string; imagePath: string; averageRating: number | null;
  totalReviews: number; latestReview: Review | null; reviews: Review[]; menuItems: MenuItem[]; facilityReviews: FacilityReview[];
};

function ReviewItem({ review, onChange, canManage }: { review: Review; onChange: () => void; canManage: boolean }) {
  const [editing, setEditing] = useState(false);
  const [rating, setRating] = useState(review.rating);
  const [comment, setComment] = useState(review.comment);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  async function save() {
    setBusy(true); setError('');
    try {
      const response = await fetch(`/api/reviews/${review.id}`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ rating, comment }) });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error ?? 'Could not update review.');
      setEditing(false); onChange();
    } catch (reason) { setError(reason instanceof Error ? reason.message : 'Could not update review.'); }
    finally { setBusy(false); }
  }
  async function remove() {
    if (!window.confirm('Delete this review?')) return;
    setBusy(true); setError('');
    try {
      const response = await fetch(`/api/reviews/${review.id}`, { method: 'DELETE' });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error ?? 'Could not delete review.');
      onChange();
    } catch (reason) { setError(reason instanceof Error ? reason.message : 'Could not delete review.'); }
    finally { setBusy(false); }
  }
  return <article className="review-item">
    <div className="review-item-top"><span className="review-author">@{review.reviewerUsername || 'diner'}</span><time dateTime={review.createdAt}>{new Date(review.createdAt).toLocaleDateString()}</time></div>
    <div className="review-rating-row"><span className="review-stars" aria-label={`${review.rating} out of 5 stars`}>{'★'.repeat(review.rating)}<span className="empty-stars">{'☆'.repeat(5 - review.rating)}</span></span></div>
    {canManage && editing ? <div className="review-edit"><div className="star-options compact-stars">{[1, 2, 3, 4, 5].map((n) => <button key={n} type="button" className={`star-choice${rating >= n ? ' selected' : ''}`} aria-label={`${n} stars`} onClick={() => setRating(n)}>★</button>)}</div><textarea aria-label="Edit review comment" rows={3} value={comment} onChange={(event) => setComment(event.target.value)} /><div className="review-actions"><button type="button" className="small-action primary" disabled={busy || !comment.trim()} onClick={save}>{busy ? 'Saving…' : 'Save changes'}</button><button type="button" className="small-action" onClick={() => { setEditing(false); setComment(review.comment); setRating(review.rating); }}>Cancel</button></div></div>
      : <><p>{review.comment}</p>{canManage && <div className="review-actions"><button type="button" className="small-action" disabled={busy} onClick={() => setEditing(true)}>Edit</button><button type="button" className="small-action delete-action" disabled={busy} onClick={remove}>Delete</button></div>}</>}
    {error && <p className="notice" role="alert">{error}</p>}
  </article>;
}

export default function RestaurantPage({ restaurantId }: { restaurantId: string }) {
  const [restaurant, setRestaurant] = useState<Restaurant | null>(null);
  const [error, setError] = useState('');
  const [currentUserId, setCurrentUserId] = useState<number | null>(null);
  const load = useCallback(() => {
    Promise.all([
      fetch(`/api/restaurants/${encodeURIComponent(restaurantId)}`).then(async (response) => {
        const result = await response.json();
        if (!response.ok) throw new Error(result.error);
        return result as Restaurant;
      }),
      fetch('/api/auth/session').then((response) => response.json()).catch(() => ({ user: null })),
    ]).then(([result, session]) => {
      setRestaurant(result);
      setCurrentUserId(session.user?.id ? Number(session.user.id) : null);
    }).catch((reason: unknown) => setError(reason instanceof Error ? reason.message : 'Could not load the restaurant.'));
  }, [restaurantId]);
  useEffect(() => { load(); }, [load]);
  if (error) return <main className="shell"><p className="notice" role="alert">{error}</p></main>;
  if (!restaurant) return <main className="shell"><p className="muted">Loading restaurant…</p></main>;
  const reviews = [restaurant.latestReview, ...restaurant.reviews].filter((review): review is Review => Boolean(review));
  return <div className="page-wrap">
    <nav className="site-nav" aria-label="Main navigation"><Link className="brand-mark" href="/"><span className="brand-dot" />zomato lite</Link><span className="nav-note">A little local love</span></nav>
    <main className="shell restaurant-shell">
      <Link className="back-link" href="/">← All restaurants</Link>
      <header className="restaurant-heading"><p className="eyebrow">Restaurant · Ludhiana</p><h1>{restaurant.name}</h1><p className="subheading">{restaurant.cuisine} <span aria-hidden="true">·</span> {restaurant.area}</p></header>
      <FoodGallery slides={[{ src: restaurant.imagePath, alt: `${restaurant.cuisine} at ${restaurant.name}`, title: restaurant.name, detail: restaurant.cuisine }, ...restaurant.menuItems.map((item) => ({ src: item.imagePath, alt: item.name, title: item.name, detail: `${item.category} · ₹${item.price}` }))]} />
      <section className="rating-block" aria-label="Restaurant rating"><span className="rating-value">{restaurant.averageRating ?? '—'}</span><span className="rating-star" aria-hidden="true">★</span><span className="review-count">{restaurant.totalReviews} {restaurant.totalReviews === 1 ? 'review' : 'reviews'}</span></section>
      <section className="restaurant-menu"><div className="section-heading"><div><p className="eyebrow">Made for your next bite</p><h2>Menu highlights</h2></div><span>{restaurant.menuItems.length} items</span></div><div className="detail-menu-list">{restaurant.menuItems.map((item) => <article className="detail-menu-item" key={item.id}><span className={`diet-box ${item.isVeg ? 'veg' : 'non-veg'}`} aria-label={item.isVeg ? 'Vegetarian' : 'Non-vegetarian'}><span /></span><div className="menu-photo-wrap"><div className="menu-item-photo"><Image src={item.imagePath} alt={item.name} width={128} height={96} unoptimized sizes="64px" /></div>{item.imageCreditUrl && <a className="menu-photo-credit" href={item.imageCreditUrl} target="_blank" rel="noreferrer">Photo credit</a>}</div><div className="detail-menu-copy"><h3>{item.name}</h3><p>{item.category} · {item.subcategory}</p><div className="dish-review-list" aria-label={`Reviews for ${item.name}`}>{item.reviews.map((review) => <p className="dish-review" key={review.id}><span className="dish-review-stars" aria-label={`${review.rating} out of 5 stars`}>{'★'.repeat(review.rating)}</span><span>“{review.comment}”</span><small>— {review.reviewerUsername}</small></p>)}</div></div><strong className="menu-item-price">₹{item.price}</strong></article>)}</div></section>
      <section className="facility-section"><div className="section-heading"><div><p className="eyebrow">The feel of the place</p><h2>Restaurant notes</h2></div><span>What to expect</span></div><div className="facility-grid">{restaurant.facilityReviews.map((review) => <article className="facility-card" key={review.category}><div className="facility-card-top"><h3>{review.category}</h3><span><b>{review.rating}</b> / 5 <span aria-hidden="true">★</span></span></div><p>{review.comment}</p></article>)}</div></section>
      {reviews.length ? <section className="older-section"><h2>Reviews</h2><div className="review-list">{reviews.map((review) => <ReviewItem key={review.id} review={review} onChange={load} canManage={currentUserId !== null && review.userId !== null && Number(review.userId) === currentUserId} />)}</div></section> : <section className="empty-state"><h2>Be the first to leave a review</h2><p>Your experience can help someone decide what to order.</p></section>}
      <Link className="button button-link" href={`/review/${restaurantId}`}>Write a review <span aria-hidden="true">↗</span></Link>
    </main><footer className="site-footer">Good food. Honest reviews. Close to home.</footer>
  </div>;
}
