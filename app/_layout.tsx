import { Stack, useRouter, useSegments } from "expo-router";
import { useEffect } from "react";

export default function Layout() {
  const router = useRouter();
  const segments = useSegments();

  useEffect(() => {
    const inAuth = segments[0] === "(auth)";
    const inApp = segments[0] === "(app)";

    if (!inAuth && !inApp) {
      router.replace("/welcome");
    }
  }, [segments]);

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="welcome" />
      <Stack.Screen name="login" />
      <Stack.Screen name="signup-step1" />
      <Stack.Screen name="signup-step2" />
      <Stack.Screen name="(tabs)" />
    </Stack>
  );
}
