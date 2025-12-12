import { create } from 'zustand';
import { CachedImage } from '@/src/utils/cache';

interface GalleryState {
  images: CachedImage[];
  isLoading: boolean;
  isRefreshing: boolean;
  error: string | null;
  setImages: (images: CachedImage[]) => void;
  addImages: (images: CachedImage[]) => void;
  setLoading: (loading: boolean) => void;
  setRefreshing: (refreshing: boolean) => void;
  setError: (error: string | null) => void;
}

export const useGalleryStore = create<GalleryState>((set) => ({
  images: [],
  isLoading: true,
  isRefreshing: false,
  error: null,
  setImages: (images) => set({ images }),
  addImages: (newImages) =>
    set((state) => {
      const existing = new Set(state.images.map((i) => i.id));
      const merged = state.images.concat(newImages.filter((i) => !existing.has(i.id)));
      return { images: merged };
    }),
  setLoading: (isLoading) => set({ isLoading }),
  setRefreshing: (isRefreshing) => set({ isRefreshing }),
  setError: (error) => set({ error }),
}));
