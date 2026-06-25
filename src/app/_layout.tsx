import { useEffect, useState } from "react";
import {
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
  Inter_700Bold,
} from "@expo-google-fonts/inter";
import { useFonts } from "expo-font";
import { Stack, useRouter, SplashScreen } from "expo-router";
import { getNearestHub } from "~/src/storage/data";

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [fontsLoaded] = useFonts({
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    Inter_700Bold,
  });

  const [isReady, setIsReady] = useState(false);
  const router = useRouter();

  useEffect(() => {
    async function prepare() {
      if (!fontsLoaded) return;
      try {
        const hub = await getNearestHub();
        if (!hub) {
          // Wrap in a small timeout to ensure navigation mounts properly
          setTimeout(() => {
            router.replace("/onboarding");
          }, 0);
        }
      } catch (e) {
        console.warn(e);
      } finally {
        setIsReady(true);
        SplashScreen.hideAsync();
      }
    }

    prepare();
  }, [fontsLoaded]);

  if (!fontsLoaded || !isReady) {
    return null;
  }

  return (
    <Stack screenOptions={{ headerShown: false, statusBarHidden: false }} initialRouteName="(tabs)">
      <Stack.Screen name="(tabs)" options={{ animation: "fade" }} />
      <Stack.Screen name="onboarding" options={{ animation: "fade" }} />
    </Stack>
  );
}
