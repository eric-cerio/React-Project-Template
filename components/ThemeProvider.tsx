import React, { useEffect } from 'react';
import { useColorScheme } from 'react-native';
import { useThemeStore } from '../stores/theme-store';
import { getThemeColors } from '../lib/theme';

interface ThemeProviderProps {
  children: React.ReactNode;
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
  const colorScheme = useColorScheme();
  const { theme, isDark, setTheme } = useThemeStore();

  useEffect(() => {
    if (theme === 'system') {
      setTheme('system');
    }
  }, [colorScheme, theme, setTheme]);

  useEffect(() => {
    // Update isDark and colors based on current theme and system preference
    if (theme === 'system') {
      const shouldBeDark = colorScheme === 'dark';
      useThemeStore.setState({ 
        isDark: shouldBeDark,
        colors: getThemeColors(shouldBeDark)
      });
    }
  }, [theme, colorScheme]);

  return <>{children}</>;
};
