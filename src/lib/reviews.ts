import { siteConfig, type Review } from '../config/site.config';

interface GoogleReview {
  author_name: string;
  rating: number;
  text: string;
  relative_time_description?: string;
  profile_photo_url?: string;
}

interface GooglePlaceDetails {
  result?: {
    rating?: number;
    user_ratings_total?: number;
    reviews?: GoogleReview[];
  };
}

export interface ReviewsData {
  reviews: Review[];
  rating: number;
  totalReviews: number;
}

/**
 * Busca as avaliacoes do Google Business em build time.
 *
 * Configure `GOOGLE_PLACES_API_KEY` e `googlePlaceId` em `site.config.ts`.
 * Sem credenciais, retorna as avaliacoes de fallback da config.
 */
export async function getGoogleReviews(limit = 6): Promise<ReviewsData> {
  const apiKey = import.meta.env.GOOGLE_PLACES_API_KEY;
  const placeId = siteConfig.testimonials.googlePlaceId;

  const fallback: ReviewsData = {
    reviews: siteConfig.testimonials.fallbackReviews.slice(0, limit),
    rating: siteConfig.testimonials.rating,
    totalReviews: siteConfig.testimonials.totalReviews,
  };

  if (!apiKey || !placeId) return fallback;

  try {
    const fields = 'rating,user_ratings_total,reviews';
    const url =
      `https://maps.googleapis.com/maps/api/place/details/json` +
      `?place_id=${placeId}&fields=${fields}&reviews_sort=newest&language=pt-BR&key=${apiKey}`;
    const res = await fetch(url);

    if (!res.ok) throw new Error(`Google Places API: ${res.status}`);

    const json = (await res.json()) as GooglePlaceDetails;
    const result = json.result;
    if (!result?.reviews?.length) return fallback;

    return {
      reviews: result.reviews.slice(0, limit).map((r) => ({
        author: r.author_name,
        rating: r.rating,
        text: r.text,
        relativeTime: r.relative_time_description,
        avatar: r.profile_photo_url,
      })),
      rating: result.rating ?? fallback.rating,
      totalReviews: result.user_ratings_total ?? fallback.totalReviews,
    };
  } catch (error) {
    console.warn('[reviews] usando fallback:', (error as Error).message);
    return fallback;
  }
}
