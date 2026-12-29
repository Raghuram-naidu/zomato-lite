'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';

type Slide = { src: string; alt: string; title: string; detail: string };

export default function FoodGallery({ slides }: { slides: Slide[] }) {
  const [active, setActive] = useState(0);
  useEffect(() => {
    if (slides.length < 2) return;
    const timer = window.setInterval(() => setActive((index) => (index + 1) % slides.length), 5200);
    return () => window.clearInterval(timer);
  }, [slides.length]);
  if (!slides.length) return null;
  const slide = slides[active];
  const move = (direction: number) => setActive((index) => (index + direction + slides.length) % slides.length);

  return <section className="food-gallery" aria-label={`Photo slideshow at ${slide.title}`}>
    <figure className="food-photo food-photo-main">
      <Image key={slide.src} src={slide.src} alt={slide.alt} width={1536} height={1024} priority={active === 0} unoptimized sizes="(max-width: 700px) 100vw, 1120px" />
      <figcaption><span>{slide.title}</span><small>{slide.detail}</small></figcaption>
      <button className="gallery-arrow gallery-previous" type="button" aria-label="Previous photo" onClick={() => move(-1)}>‹</button>
      <button className="gallery-arrow gallery-next" type="button" aria-label="Next photo" onClick={() => move(1)}>›</button>
      <div className="gallery-pagination" aria-label="Choose a photo">
        {slides.map((item, index) => <button key={item.src} type="button" className={index === active ? 'active' : ''} aria-label={`Show photo ${index + 1}: ${item.title}`} aria-current={index === active ? 'true' : undefined} onClick={() => setActive(index)} />)}
      </div>
    </figure>
  </section>;
}
