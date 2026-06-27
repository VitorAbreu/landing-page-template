import { useState } from 'react';
import type { Review } from '../config/site.config';

interface TestimonialsProps {
  reviews: Review[];
  rating: number;
  totalReviews: number;
  googleReviewsUrl: string;
  cta: { label: string; href: string };
}

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex" aria-label={`${rating} de 5 estrelas`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          className={`h-5 w-5 ${i < Math.round(rating) ? 'text-amber-400' : 'text-slate-300'}`}
          fill="currentColor"
          viewBox="0 0 20 20"
          aria-hidden="true"
        >
          <path d="M9.05 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.96a1 1 0 00.95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.368 2.447a1 1 0 00-.364 1.118l1.287 3.96c.3.922-.755 1.688-1.54 1.118l-3.367-2.447a1 1 0 00-1.176 0l-3.367 2.447c-.784.57-1.838-.196-1.539-1.118l1.286-3.96a1 1 0 00-.363-1.118L2.07 9.387c-.783-.57-.38-1.81.588-1.81h4.163a1 1 0 00.95-.69l1.286-3.96z" />
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials({
  reviews,
  rating,
  totalReviews,
  googleReviewsUrl,
  cta,
}: TestimonialsProps) {
  const [active, setActive] = useState(0);
  const total = reviews.length;

  const go = (dir: number) => setActive((prev) => (prev + dir + total) % total);

  if (total === 0) return null;

  const review = reviews[active];

  return (
    <div className="mx-auto max-w-3xl">
      {/* Resumo da nota */}
      <div className="flex flex-col items-center gap-2">
        <div className="flex items-center gap-3">
          <span className="text-4xl font-extrabold text-ink">{rating.toFixed(1)}</span>
          <div className="flex flex-col">
            <Stars rating={rating} />
            <span className="text-sm text-ink-muted">{totalReviews}+ avaliacoes no Google</span>
          </div>
        </div>
      </div>

      {/* Card do depoimento */}
      <div className="relative mt-10">
        <blockquote className="rounded-3xl border border-black/5 bg-surface p-8 text-center shadow-xl sm:p-12">
          <Stars rating={review.rating} />
          <p className="mt-6 text-lg leading-relaxed text-ink sm:text-xl">“{review.text}”</p>
          <footer className="mt-6 flex items-center justify-center gap-3">
            {review.avatar ? (
              <img
                src={review.avatar}
                alt={review.author}
                className="h-11 w-11 rounded-full object-cover"
                loading="lazy"
              />
            ) : (
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-100 font-bold text-brand-700">
                {review.author.charAt(0)}
              </div>
            )}
            <div className="text-left">
              <p className="font-semibold text-ink">{review.author}</p>
              {review.relativeTime && (
                <p className="text-sm text-ink-muted">{review.relativeTime}</p>
              )}
            </div>
          </footer>
        </blockquote>

        {total > 1 && (
          <div className="mt-8 flex items-center justify-center gap-4">
            <button
              onClick={() => go(-1)}
              aria-label="Depoimento anterior"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-black/10 bg-surface text-ink transition hover:border-brand-300 hover:text-brand-600 active:scale-95"
            >
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            <div className="flex gap-2">
              {reviews.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  aria-label={`Ir para o depoimento ${i + 1}`}
                  aria-current={i === active}
                  className={`h-2.5 rounded-full transition-all ${
                    i === active ? 'w-6 bg-brand-600' : 'w-2.5 bg-slate-300 hover:bg-slate-400'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={() => go(1)}
              aria-label="Proximo depoimento"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-black/10 bg-surface text-ink transition hover:border-brand-300 hover:text-brand-600 active:scale-95"
            >
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        )}
      </div>

      <div className="mt-10 text-center">
        <a
          href={cta.href}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block rounded-theme border border-black/10 bg-surface px-7 py-3.5 font-semibold text-ink transition hover:border-brand-300 hover:text-brand-600"
        >
          {cta.label}
        </a>
      </div>
    </div>
  );
}
