import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useFrameworkReady } from '@/hooks/useFrameworkReady';
import { useThemeStore } from '@/src/store/useThemeStore';

export default function RootLayout() {
  useFrameworkReady();
  const mode = useThemeStore((s) => s.mode);

  return (
    <>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="+not-found" />
      </Stack>

      <StatusBar style={mode === 'dark' ? 'light' : 'dark'} />
    </>
  );
}
