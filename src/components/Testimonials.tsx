import { useState } from 'react';
import type { Review } from '../config/site.config';

interface Props { reviews: Review[]; rating: number; totalReviews: number; googleReviewsUrl: string; cta: { label: string; href: string } }

function Stars({ rating }: { rating: number }) {
  return <div className="flex" aria-label={`${rating} de 5 estrelas`}>{Array.from({ length: 5 }).map((_, i) => <span key={i} className={`text-xl ${i < Math.round(rating) ? 'text-amber-400' : 'text-slate-300'}`} aria-hidden="true">★</span>)}</div>;
}

export default function Testimonials({ reviews, rating, totalReviews, cta }: Props) {
  const [active, setActive] = useState(0);
  if (!reviews.length) return null;
  const review = reviews[active];
  const move = (direction: number) => setActive((current) => (current + direction + reviews.length) % reviews.length);
  return <div className="mx-auto max-w-3xl">
    <div className="flex flex-col items-center gap-2"><div className="flex items-center gap-3"><span className="text-4xl font-extrabold text-ink">{rating.toFixed(1)}</span><div><Stars rating={rating} /><span className="text-sm text-ink-muted">{totalReviews} avaliações no Google</span></div></div></div>
    <blockquote className="mt-10 rounded-3xl border border-black/5 bg-surface p-8 text-center shadow-xl sm:p-12"><Stars rating={review.rating} /><p className="mt-6 text-lg leading-relaxed text-ink sm:text-xl">“{review.text}”</p><footer className="mt-6"><p className="font-semibold text-ink">{review.author}</p>{review.relativeTime && <p className="text-sm text-ink-muted">{review.relativeTime}</p>}</footer></blockquote>
    {reviews.length > 1 && <div className="mt-8 flex items-center justify-center gap-4"><button type="button" onClick={() => move(-1)} aria-label="Depoimento anterior" className="rounded-full border border-black/10 px-4 py-2 text-ink hover:border-brand-300">‹</button><span className="text-sm text-ink-muted">{active + 1} / {reviews.length}</span><button type="button" onClick={() => move(1)} aria-label="Próximo depoimento" className="rounded-full border border-black/10 px-4 py-2 text-ink hover:border-brand-300">›</button></div>}
    <div className="mt-10 text-center"><a href={cta.href} target="_blank" rel="noopener noreferrer" className="inline-block rounded-theme border border-black/10 bg-surface px-7 py-3.5 font-semibold text-ink hover:border-brand-300 hover:text-brand-700">{cta.label}</a></div>
  </div>;
}
