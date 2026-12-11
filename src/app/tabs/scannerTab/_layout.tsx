import { ScannerContextProvider } from '@/contexts/ScannerContext';
import { Stack } from 'expo-router';

export default function Layout() {
  return (
    <ScannerContextProvider>
      <Stack>
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="confirmAddPage" options={{ headerShown: false }} />
      </Stack>
    </ScannerContextProvider>
  );
}