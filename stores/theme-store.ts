import { create } from 'zustand';
import { getThemeColors, ThemeColors } from '../lib/theme';

type ThemeMode = 'light' | 'dark' | 'system';

interface ThemeState {
  theme: ThemeMode;
  isDark: boolean;
  colors: ThemeColors;
  setTheme: (theme: ThemeMode) => void;
  toggleTheme: () => void;
}

export const useThemeStore = create<ThemeState>((set, get) => ({
  theme: 'system',
  isDark: false,
  colors: getThemeColors(false), // Default to light theme colors
  setTheme: (theme: ThemeMode) => {
    const isDark = theme === 'dark' || (theme === 'system' && false); // Will be updated by provider
    set({
      theme,
      isDark,
      colors: getThemeColors(isDark),
    });
  },
  toggleTheme: () => {
    const currentTheme = get().theme;
    if (currentTheme === 'system') {
      set({
        theme: 'dark',
        isDark: true,
        colors: getThemeColors(true),
      });
    } else if (currentTheme === 'dark') {
      set({
        theme: 'light',
        isDark: false,
        colors: getThemeColors(false),
      });
    } else {
      set({
        theme: 'dark',
        isDark: true,
        colors: getThemeColors(true),
      });
    }
  },
}));
