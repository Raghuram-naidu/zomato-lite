'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';

type MenuItem = { id: number; name: string; category: string; subcategory: string; price: number; isVeg: boolean };
type RestaurantCard = {
  id: number; name: string; cuisine: string; area: string; imagePath: string;
  averageRating: number | null; totalReviews: number; menuItems: MenuItem[];
};
const areas = ['Model Town', 'Sarabha Nagar', 'Civil Lines', 'BRS Nagar', 'Ghumar Mandi', 'Sector 32', 'Ferozepur Road'];
function areaDistance(area: string, origin: string) {
  const from = areas.indexOf(origin);
  const to = areas.indexOf(area);
  return to < 0 || from < 0 ? Number.MAX_SAFE_INTEGER : Math.abs(to - from);
}

function CustomerAssistant({ restaurants }: { restaurants: RestaurantCard[] }) {
  const [open, setOpen] = useState(false);
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('Hi! Tell me what you feel like eating, your budget, or whether you want veg food.');
  function ask(event: React.FormEvent) {
    event.preventDefault();
    const q = question.trim().toLowerCase();
    if (!q) return;
    const budget = Number(q.match(/(?:under|below|less than)\s*₹?\s*(\d+)/)?.[1]);
    const wantNonVeg = q.includes('non veg') || q.includes('non-veg');
    const wantVeg = !wantNonVeg && q.includes('veg');
    const matches = restaurants.flatMap((restaurant) => restaurant.menuItems
      .filter((item) => `${restaurant.name} ${restaurant.cuisine} ${restaurant.area} ${item.name} ${item.category} ${item.subcategory}`.toLowerCase().includes(q)
        || (wantVeg && item.isVeg) || (wantNonVeg && !item.isVeg))
      .filter((item) => !budget || item.price <= budget)
      .map((item) => `${item.name} at ${restaurant.name} in ${restaurant.area} — ₹${item.price}`));
    if (q.includes('cheap') || q.includes('budget')) {
      const affordable = restaurants.flatMap((r) => r.menuItems.map((m) => ({ r, m }))).sort((a, b) => a.m.price - b.m.price).slice(0, 3);
      setAnswer(`Budget picks: ${affordable.map(({ r, m }) => `${m.name} at ${r.name} (₹${m.price})`).join('; ')}.`);
    } else if (matches.length) setAnswer(`Here are a few matches: ${matches.slice(0, 3).join('; ')}.`);
      else setAnswer('Try a dish, cuisine, category, or neighbourhood such as dosa, Punjabi, beverages, or Model Town.');
    setQuestion('');
  }
  return <aside className={`assistant${open ? ' assistant-open' : ''}`} aria-label="Customer assistant">
    {open && <div className="assistant-panel">
      <div className="assistant-heading"><div><b>Your food guide</b><small>Here to help you choose</small></div><button type="button" aria-label="Close assistant" onClick={() => setOpen(false)}>×</button></div>
      <p className="assistant-answer">{answer}</p>
      <form onSubmit={ask} className="assistant-form"><input aria-label="Ask the food guide" value={question} onChange={(event) => setQuestion(event.target.value)} placeholder="Try ‘veg under 200’" /><button type="submit">Ask</button></form>
    </div>}
    <button type="button" className="assistant-launch" onClick={() => setOpen((value) => !value)}><span aria-hidden="true">✦</span> Food assistant</button>
  </aside>;
}

export default function RestaurantDirectory() {
  const [restaurants, setRestaurants] = useState<RestaurantCard[]>([]);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [subcategory, setSubcategory] = useState('All');
  const [diet, setDiet] = useState('All');
  const [sort, setSort] = useState('rating');
  const [nearArea, setNearArea] = useState('Model Town');
  const [page, setPage] = useState(1);

  useEffect(() => {
    fetch('/api/restaurants').then(async (response) => {
      const result = await response.json();
      if (!response.ok) throw new Error('Could not load restaurants.');
      return result as RestaurantCard[];
    }).then(setRestaurants).catch(() => setError('Could not load restaurants right now.'));
  }, []);

  const categories = useMemo(() => ['All', ...Array.from(new Set(restaurants.flatMap((r) => r.menuItems.map((m) => m.category)))).sort()], [restaurants]);
  const subcategories = useMemo(() => ['All', ...Array.from(new Set(restaurants.flatMap((r) => r.menuItems.filter((m) => category === 'All' || m.category === category).map((m) => m.subcategory)))).sort()], [restaurants, category]);
  const visible = useMemo(() => {
    const q = search.trim().toLowerCase();
    return restaurants.map((restaurant) => {
      const restaurantMatches = q && `${restaurant.name} ${restaurant.cuisine} ${restaurant.area}`.toLowerCase().includes(q);
      return { ...restaurant, menuItems: restaurant.menuItems.filter((item) =>
        (category === 'All' || item.category === category) && (subcategory === 'All' || item.subcategory === subcategory)
        && (diet === 'All' || (diet === 'Veg' ? item.isVeg : !item.isVeg))
        && (!q || restaurantMatches || `${item.name} ${item.category} ${item.subcategory}`.toLowerCase().includes(q))) };
    }).filter((r) => r.menuItems.length > 0)
      .sort((a, b) => sort === 'price' ? Math.min(...a.menuItems.map((i) => i.price)) - Math.min(...b.menuItems.map((i) => i.price))
        : sort === 'nearest' ? areaDistance(a.area, nearArea) - areaDistance(b.area, nearArea) || a.name.localeCompare(b.name)
        : sort === 'reviews' ? b.totalReviews - a.totalReviews : (b.averageRating ?? 0) - (a.averageRating ?? 0));
  }, [restaurants, search, category, subcategory, diet, sort, nearArea]);
  const pageCount = Math.max(1, Math.ceil(visible.length / 6));
  const pageItems = visible.slice((page - 1) * 6, page * 6);
  useEffect(() => { setPage(1); }, [search, category, subcategory, diet, sort, nearArea]);
  useEffect(() => { if (page > pageCount) setPage(pageCount); }, [page, pageCount]);

  return <div className="page-wrap">
    <nav className="site-nav" aria-label="Main navigation"><Link className="brand-mark" href="/"><span className="brand-dot" />zomato lite</Link><div className="nav-actions"><span className="nav-note">A little local love</span><Link className="nav-signup" href="/signup">Sign up</Link><Link className="nav-login" href="/login">Log in</Link></div></nav>
    <main className="directory-shell">
      <header className="directory-intro"><p className="eyebrow">A good place to start</p><h1>Find your next favourite.</h1><p className="subheading">{restaurants.length ? `${restaurants.length} neighbourhood restaurants, ${restaurants.reduce((count, item) => count + item.menuItems.length, 0)} menu favourites` : 'A growing list of neighbourhood restaurants and menu favourites'}, with honest reviews from diners.</p></header>
      <section className="discovery-tools" aria-label="Find food">
        <label className="search-box"><span aria-hidden="true">⌕</span><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search dishes, restaurants, cuisines…" aria-label="Search dishes and restaurants" />{search && <button type="button" aria-label="Clear search" onClick={() => setSearch('')}>×</button>}</label>
        <div className="category-tabs" role="tablist" aria-label="Food categories">{categories.map((item) => <button type="button" role="tab" aria-selected={category === item} className={category === item ? 'active' : ''} key={item} onClick={() => { setCategory(item); setSubcategory('All'); }}>{item}</button>)}</div>
        <div className="filter-row"><label>Subcategory<select value={subcategory} onChange={(event) => setSubcategory(event.target.value)}>{subcategories.map((item) => <option key={item}>{item}</option>)}</select></label><label>Diet<select value={diet} onChange={(event) => setDiet(event.target.value)}><option>All</option><option>Veg</option><option>Non-veg</option></select></label><label>Sort by<select value={sort} onChange={(event) => setSort(event.target.value)}><option value="rating">Top rated</option><option value="price">Lowest starting price</option><option value="nearest">Nearest area</option><option value="reviews">Most reviewed</option></select></label>{sort === 'nearest' && <label>Near<select value={nearArea} onChange={(event) => setNearArea(event.target.value)}>{areas.map((area) => <option key={area}>{area}</option>)}</select></label>}</div>
        <p className="result-count">Showing {visible.length ? (page - 1) * 6 + 1 : 0}–{Math.min(page * 6, visible.length)} of {visible.length} restaurants</p>
      </section>
      {error && <p className="notice" role="alert">{error}</p>}
      {restaurants.length === 0 && !error ? <p className="muted">Loading restaurants…</p> : visible.length === 0 ? <div className="empty-results"><h2>No matches yet</h2><p>Try another dish, category, or neighbourhood.</p></div> : (
        <section className="restaurant-grid" aria-label={`Restaurants in Ludhiana, page ${page}`}>{pageItems.map((restaurant) => <article className="restaurant-card" key={restaurant.id}>
          <Link className="restaurant-card-link" href={`/restaurant/${restaurant.id}`}><div className="restaurant-card-image"><Image src={restaurant.imagePath} alt={`${restaurant.cuisine} food at ${restaurant.name}`} fill unoptimized sizes="(max-width: 640px) 100vw, (max-width: 950px) 50vw, 33vw" /><span className="card-rating">{restaurant.averageRating ?? '—'} <span aria-hidden="true">★</span></span></div>
            <div className="restaurant-card-copy"><div className="restaurant-card-title"><h2>{restaurant.name}</h2><span className="card-review-count">{restaurant.totalReviews} reviews</span></div><p>{restaurant.cuisine} <span aria-hidden="true">·</span> {restaurant.area}</p></div></Link>
          <div className="menu-preview">{restaurant.menuItems.map((item) => <div className="menu-preview-item" key={item.id}><span className={`diet-dot ${item.isVeg ? 'veg' : 'non-veg'}`} aria-label={item.isVeg ? 'Vegetarian' : 'Non-vegetarian'} /> <div className="menu-preview-copy"><b>{item.name}</b><small>{item.category} · {item.subcategory}</small></div><strong>₹{item.price}</strong></div>)}</div>
        </article>)}</section>
      )}
      {visible.length > 6 && <nav className="pagination" aria-label="Restaurant result pages"><button type="button" className="page-step" disabled={page === 1} onClick={() => { setPage((value) => value - 1); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>← Previous</button><div className="page-numbers">{Array.from({ length: pageCount }, (_, index) => index + 1).map((number) => <button type="button" key={number} aria-current={page === number ? 'page' : undefined} className={page === number ? 'current' : ''} onClick={() => { setPage(number); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>{number}</button>)}</div><button type="button" className="page-step" disabled={page === pageCount} onClick={() => { setPage((value) => value + 1); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>Next →</button></nav>}
    </main>
    <footer className="site-footer">Good food. Honest reviews. Close to home.</footer>
    <CustomerAssistant restaurants={restaurants} />
  </div>;
}
