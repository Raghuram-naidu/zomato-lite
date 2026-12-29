'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';

type RestaurantCard = {
  id: number;
  name: string;
  cuisine: string;
  area: string;
  imagePath: string;
  averageRating: number | null;
  totalReviews: number;
};

export default function RestaurantDirectory() {
  const [restaurants, setRestaurants] = useState<RestaurantCard[]>([]);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch('/api/restaurants')
      .then(async (response) => {
        const result = await response.json();
        if (!response.ok) throw new Error('Could not load restaurants.');
        return result as RestaurantCard[];
      })
      .then(setRestaurants)
      .catch(() => setError('Could not load restaurants right now.'));
  }, []);

  return (
    <div className="page-wrap">
      <nav className="site-nav" aria-label="Main navigation">
        <Link className="brand-mark" href="/"><span className="brand-dot" />zomato lite</Link>
        <span className="nav-note">A little local love</span>
      </nav>
      <main className="directory-shell">
        <header className="directory-intro">
          <p className="eyebrow">A good place to start</p>
          <h1>Find your next favourite.</h1>
          <p className="subheading">Seven neighbourhood spots, with honest reviews from diners.</p>
        </header>
        {error && <p className="notice" role="alert">{error}</p>}
        {restaurants.length === 0 && !error ? <p className="muted">Loading restaurants…</p> : (
          <section className="restaurant-grid" aria-label="Restaurants in Ludhiana">
            {restaurants.map((restaurant) => (
              <Link className="restaurant-card" key={restaurant.id} href={`/restaurant/${restaurant.id}`}>
                <div className="restaurant-card-image">
                  <Image src={restaurant.imagePath} alt={`${restaurant.cuisine} food at ${restaurant.name}`} fill sizes="(max-width: 640px) 100vw, (max-width: 950px) 50vw, 33vw" />
                  <span className="card-rating">{restaurant.averageRating ?? '—'} <span aria-hidden="true">★</span></span>
                </div>
                <div className="restaurant-card-copy">
                  <div className="restaurant-card-title">
                    <h2>{restaurant.name}</h2>
                    <span className="card-review-count">{restaurant.totalReviews} reviews</span>
                  </div>
                  <p>{restaurant.cuisine} <span aria-hidden="true">·</span> {restaurant.area}</p>
                </div>
              </Link>
            ))}
          </section>
        )}
      </main>
      <footer className="site-footer">Good food. Honest reviews. Close to home.</footer>
    </div>
  );
}
