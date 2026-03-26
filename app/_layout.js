import { Stack } from 'expo-router';
import { colors } from '../src/theme/colors';

export default function Layout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: colors.background },
        headerTintColor: colors.text,
        headerShadowVisible: false,
        contentStyle: { backgroundColor: colors.background },
      }}
    >
      {/* 'index' is automatically your home screen */}
      <Stack.Screen name="index" options={{ title: 'Pantry Chef' }} />
      <Stack.Screen name="recipes" options={{ title: 'Your Recipes' }} />
    </Stack>
  );
}