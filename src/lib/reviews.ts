import { siteConfig, type Review } from '../config/site.config';

interface LegacyGoogleReview { author_name: string; rating: number; text: string; relative_time_description?: string; profile_photo_url?: string }
interface LegacyPlaceDetails { result?: { rating?: number; user_ratings_total?: number; reviews?: LegacyGoogleReview[] } }
interface NewGoogleReview {
  rating?: number;
  text?: { text?: string };
  relativePublishTimeDescription?: string;
  authorAttribution?: { displayName?: string; photoUri?: string };
}
interface NewPlaceDetails { rating?: number; userRatingCount?: number; reviews?: NewGoogleReview[] }

export interface ReviewsData { reviews: Review[]; rating: number; totalReviews: number }

const emptyReviews: ReviewsData = { reviews: [], rating: 0, totalReviews: 0 };

function normalizeLegacy(reviews: LegacyGoogleReview[] = []): Review[] {
  return reviews.map((review) => ({ author: review.author_name, rating: review.rating, text: review.text, relativeTime: review.relative_time_description, avatar: review.profile_photo_url }));
}

function normalizeNew(reviews: NewGoogleReview[] = []): Review[] {
  return reviews.map((review) => ({ author: review.authorAttribution?.displayName ?? 'Cliente', rating: review.rating ?? 0, text: review.text?.text ?? '', relativeTime: review.relativePublishTimeDescription, avatar: review.authorAttribution?.photoUri })).filter((review) => review.text);
}

/** Busca avaliações reais durante o build, usando Places API atual e rota legada como fallback. */
export async function getGoogleReviews(limit = 6): Promise<ReviewsData> {
  const apiKey = import.meta.env.GOOGLE_PLACES_API_KEY;
  const placeId = siteConfig.testimonials.googlePlaceId;
  if (!apiKey || !placeId) return emptyReviews;

  try {
    const currentController = new AbortController();
    const currentTimeout = setTimeout(() => currentController.abort(), 8000);
    const response = await fetch(`https://places.googleapis.com/v1/places/${placeId}?languageCode=pt-BR`, {
      headers: { 'X-Goog-Api-Key': apiKey, 'X-Goog-FieldMask': 'rating,userRatingCount,reviews' },
      signal: currentController.signal,
    });
    clearTimeout(currentTimeout);
    if (response.ok) {
      const result = (await response.json()) as NewPlaceDetails;
      const reviews = normalizeNew(result.reviews).slice(0, limit);
      if (reviews.length) return { reviews, rating: result.rating ?? 0, totalReviews: result.userRatingCount ?? reviews.length };
    }
  } catch (error) {
    console.warn('[reviews] Places API atual indisponível:', (error as Error).message);
  }

  try {
    const fields = 'rating,user_ratings_total,reviews';
    const url = `https://maps.googleapis.com/maps/api/place/details/json?place_id=${placeId}&fields=${fields}&reviews_sort=newest&language=pt-BR&key=${apiKey}`;
    const legacyController = new AbortController();
    const legacyTimeout = setTimeout(() => legacyController.abort(), 8000);
    const response = await fetch(url, { signal: legacyController.signal });
    clearTimeout(legacyTimeout);
    if (!response.ok) return emptyReviews;
    const result = ((await response.json()) as LegacyPlaceDetails).result;
    const reviews = normalizeLegacy(result?.reviews).slice(0, limit);
    return reviews.length ? { reviews, rating: result?.rating ?? 0, totalReviews: result?.user_ratings_total ?? reviews.length } : emptyReviews;
  } catch (error) {
    console.warn('[reviews] usando estado sem avaliações:', (error as Error).message);
    return emptyReviews;
  }
}
