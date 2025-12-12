import { create } from 'zustand';

export type ThemeMode = 'light' | 'dark';

interface ThemeState {
  mode: ThemeMode;
  toggle: () => void;
}

export const useThemeStore = create<ThemeState>((set, get) => ({
  // Start inverted (dark) by default per request
  mode: 'dark',
  toggle: () => set({ mode: get().mode === 'dark' ? 'light' : 'dark' }),
}));

export const themeColors = (mode: ThemeMode) => ({
  background: mode === 'dark' ? '#000000' : '#FFFFFF',
  card: mode === 'dark' ? '#0A0A0A' : '#F8F8F8',
  text: mode === 'dark' ? '#FFFFFF' : '#000000',
  subtext: mode === 'dark' ? '#B0B0B0' : '#666666',
  border: mode === 'dark' ? '#1F1F1F' : '#F0F0F0',
  overlay: mode === 'dark' ? 'rgba(0,0,0,0.6)' : 'rgba(0,0,0,0.6)',
});
