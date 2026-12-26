import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen
        name="(tabs)"
        options={{ headerShown: false }}
      />

      <Stack.Screen name="tache/[id]" />

      <Stack.Screen name="formulaire/[id]" />
    </Stack>
  );
}