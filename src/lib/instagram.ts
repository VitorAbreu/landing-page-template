import { siteConfig, type InstagramPost } from '../config/site.config';

interface InstagramApiItem {
  id: string;
  caption?: string;
  media_type: 'IMAGE' | 'VIDEO' | 'CAROUSEL_ALBUM';
  media_url: string;
  thumbnail_url?: string;
  permalink: string;
}

/**
 * Busca as publicacoes mais recentes do Instagram em build time.
 *
 * Configure a variavel de ambiente `INSTAGRAM_ACCESS_TOKEN` (token de longa
 * duracao da Instagram Graph API). Sem o token, retorna os posts de fallback
 * definidos em `site.config.ts`, garantindo que o template sempre funcione.
 */
export async function getInstagramPosts(limit = 6): Promise<InstagramPost[]> {
  const token = import.meta.env.INSTAGRAM_ACCESS_TOKEN;
  const fallback = siteConfig.gallery.fallbackPosts.slice(0, limit);

  if (!token) return fallback;

  try {
    const fields = 'id,caption,media_type,media_url,thumbnail_url,permalink';
    const url = `https://graph.instagram.com/me/media?fields=${fields}&limit=${limit}&access_token=${token}`;
    const res = await fetch(url);

    if (!res.ok) throw new Error(`Instagram API: ${res.status}`);

    const json = (await res.json()) as { data?: InstagramApiItem[] };
    if (!json.data?.length) return fallback;

    return json.data.slice(0, limit).map((item) => ({
      id: item.id,
      caption: item.caption ?? '',
      image: item.media_type === 'VIDEO' ? (item.thumbnail_url ?? item.media_url) : item.media_url,
      permalink: item.permalink,
    }));
  } catch (error) {
    console.warn('[instagram] usando fallback:', (error as Error).message);
    return fallback;
  }
}
