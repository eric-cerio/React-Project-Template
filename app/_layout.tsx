import '../global.css';
import { useEffect } from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useFrameworkReady } from '@/hooks/useFrameworkReady';
import { ThemeProvider } from '../components/ThemeProvider';

const queryClient = new QueryClient();

export default function RootLayout() {
  useFrameworkReady();

  return (
    <ThemeProvider>
      <QueryClientProvider client={queryClient}>
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name='(auth)' />
          <Stack.Screen name='(tabs)' />
          <Stack.Screen name='+not-found' />
        </Stack>
        <StatusBar style='auto' />
      </QueryClientProvider>
    </ThemeProvider>
  );
}
