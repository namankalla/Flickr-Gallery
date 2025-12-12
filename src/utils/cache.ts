import AsyncStorage from '@react-native-async-storage/async-storage';

const CACHE_KEY = 'flickr_image_urls';

export interface CachedImage {
  id: string;
  url: string;
  title: string;
  author: string;
  link: string;
}

export const cacheUtils = {
  async saveImageUrls(images: CachedImage[]): Promise<void> {
    try {
      const jsonValue = JSON.stringify(images);
      await AsyncStorage.setItem(CACHE_KEY, jsonValue);
    } catch (error) {
      console.error('Error saving to cache:', error);
    }
  },

  async getImageUrls(): Promise<CachedImage[]> {
    try {
      const jsonValue = await AsyncStorage.getItem(CACHE_KEY);
      return jsonValue != null ? JSON.parse(jsonValue) : [];
    } catch (error) {
      console.error('Error reading from cache:', error);
      return [];
    }
  },

  async clearCache(): Promise<void> {
    try {
      await AsyncStorage.removeItem(CACHE_KEY);
    } catch (error) {
      console.error('Error clearing cache:', error);
    }
  },

  compareData(oldData: CachedImage[], newData: CachedImage[]): boolean {
    return JSON.stringify(oldData) === JSON.stringify(newData);
  },
};
