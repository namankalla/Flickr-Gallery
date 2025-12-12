import axios from 'axios';
import { CachedImage } from '@/src/utils/cache';

const FLICKR_API_URL =
  'https://www.flickr.com/services/feeds/photos_public.gne?format=json&nojsoncallback=1';

interface FlickrItem {
  title: string;
  link: string;
  media: {
    m: string;
  };
  author: string;
  author_id: string;
  tags: string;
}

interface FlickrResponse {
  items: FlickrItem[];
}

export const flickrApi = {
  async fetchPagedImages(page: number, perPage: number = 20): Promise<CachedImage[]> {
    // Using API 1 (REST getRecent) as per task. Prefers url_m, falls back to url_s.
    const API_KEY = '6f102c62f41998d151e5a1b48713cf13f';
    const params = new URLSearchParams({
      method: 'flickr.photos.getRecent',
      api_key: API_KEY,
      format: 'json',
      nojsoncallback: '1',
      page: String(page),
      per_page: String(perPage),
      extras: 'url_m,url_s,owner_name',
    });
    const url = `https://api.flickr.com/services/rest/?${params.toString()}`;

    const response = await axios.get(url, { timeout: 10000 });
    const photos = response.data?.photos?.photo as Array<{
      id: string;
      owner: string;
      ownername?: string;
      title: string;
      url_m?: string;
      url_s?: string;
    }>;

    if (!Array.isArray(photos)) return [];

    const images: CachedImage[] = photos
      .map((p) => {
        const url = p.url_m || p.url_s;
        if (!url) return null;
        return {
          id: p.id,
          url,
          title: p.title || 'Untitled',
          author: p.ownername || p.owner || 'Unknown',
          link: `https://www.flickr.com/photos/${p.owner}/${p.id}`,
        } as CachedImage;
      })
      .filter(Boolean) as CachedImage[];

    return images;
  },
  async fetchRecentImages(): Promise<CachedImage[]> {
    try {
      const response = await axios.get<FlickrResponse>(FLICKR_API_URL, {
        timeout: 10000,
      });

      const images: CachedImage[] = response.data.items.map((item) => ({
        id: item.link,
        url: item.media.m,
        title: item.title || 'Untitled',
        author: item.author.replace(/.*\("(.*)"\).*/, '$1') || 'Unknown',
        link: item.link,
      }));

      return images;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        throw new Error(error.message || 'Failed to fetch images');
      }
      throw new Error('Failed to fetch images');
    }
  },
};
