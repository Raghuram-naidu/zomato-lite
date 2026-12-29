'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

type RestaurantSummary = { name: string; imagePath: string };

export default function ReviewForm({ restaurantId }: { restaurantId: string }) {
  const router = useRouter();
  const [restaurantName, setRestaurantName] = useState('Restaurant review');
  const [imagePath, setImagePath] = useState('/paneer-burrito.png');
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [reviewer, setReviewer] = useState('');
  const [checkingLogin, setCheckingLogin] = useState(true);

  useEffect(() => {
    fetch(`/api/restaurants/${encodeURIComponent(restaurantId)}`)
      .then(async (response) => {
        const result = await response.json();
        if (response.ok) {
          const summary = result as RestaurantSummary;
          setRestaurantName(summary.name);
          setImagePath(summary.imagePath);
        }
      })
      .catch(() => undefined);
    fetch('/api/auth/session')
      .then((response) => response.json())
      .then((result) => setReviewer(typeof result.user?.username === 'string' ? result.user.username : ''))
      .catch(() => setReviewer(''))
      .finally(() => setCheckingLogin(false));
  }, [restaurantId]);

  const returnTo = `/review/${encodeURIComponent(restaurantId)}`;

  async function submitReview(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      const response = await fetch('/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ restaurantId: Number(restaurantId), rating, comment }),
      });
      const result = await response.json();
      if (!response.ok) {
        setError(result.error);
        return;
      }
      router.push(`/restaurant/${restaurantId}`);
    } catch {
      setError('Could not send the review. Please try again.');
    } finally {
      setSubmitting(false);
    }
  }

  if (checkingLogin) return <main className="shell"><p className="muted">Checking your sign-in…</p></main>;

  if (!reviewer) return <div className="page-wrap">
    <nav className="site-nav" aria-label="Main navigation"><Link className="brand-mark" href="/"><span className="brand-dot" />zomato lite</Link><span className="nav-note">Your table, your story</span></nav>
    <main className="shell review-gate"><Link className="back-link" href={`/restaurant/${restaurantId}`}>← Back to {restaurantName}</Link><div className="review-gate-card"><span className="auth-star">✦</span><p className="eyebrow">A voice at the table</p><h1>Reviews are better with a name.</h1><p>Make an account, then log in to share your experience at <strong>{restaurantName}</strong>.</p><Link className="button" href={`/signup?returnTo=${encodeURIComponent(returnTo)}`}>Sign up to review <span aria-hidden="true">↗</span></Link><p className="review-gate-login">Already have an account? <Link href={`/login?returnTo=${encodeURIComponent(returnTo)}`}>Log in</Link></p></div></main>
    <footer className="site-footer">Good food. Honest reviews. Close to home.</footer>
  </div>;

  return (
    <div className="page-wrap">
      <nav className="site-nav" aria-label="Main navigation">
        <Link className="brand-mark" href="/"><span className="brand-dot" />zomato lite</Link>
        <span className="nav-note">Your table, your story</span>
      </nav>
      <main className="shell review-shell">
        <Link className="back-link" href={`/restaurant/${restaurantId}`}>← Back to restaurant</Link>
        <figure className="review-food-photo">
          <Image src={imagePath} alt={`${restaurantName} food`} width={1536} height={1024} priority unoptimized sizes="(max-width: 700px) 100vw, 560px" />
        </figure>
        <header className="form-heading">
          <p className="eyebrow">Your experience</p>
          <h1>{restaurantName}</h1>
          <p className="subheading">A few words can help the next diner.</p>
          <p className="reviewing-as">Posting as <strong>@{reviewer}</strong></p>
        </header>

        <form className="review-form" onSubmit={submitReview}>
          <fieldset className="rating-picker">
            <legend>Your rating</legend>
            <div className="star-options">
              {[1, 2, 3, 4, 5].map((value) => (
                <button
                  key={value}
                  type="button"
                  className={`star-choice${rating >= value ? ' selected' : ''}`}
                  aria-label={`${value} ${value === 1 ? 'star' : 'stars'}`}
                  aria-pressed={rating === value}
                  onClick={() => setRating(value)}
                >★</button>
              ))}
            </div>
          </fieldset>

          <label className="comment-label" htmlFor="comment">Your review</label>
          <textarea
            id="comment"
            rows={6}
            value={comment}
            onChange={(event) => setComment(event.target.value)}
            placeholder="What should other diners know?"
            required
          />
          {error && <p className="notice" role="alert">{error}</p>}
          <button className="button" type="submit" disabled={rating === 0 || comment.trim().length === 0 || submitting}>
            {submitting ? 'Sending…' : 'Submit review'}
          </button>
        </form>
      </main>
      <footer className="site-footer">Good food. Honest reviews. Close to home.</footer>
    </div>
  );
}
