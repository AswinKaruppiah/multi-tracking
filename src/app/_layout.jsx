import "@/styles/global.css";
import { QueryClientProvider } from "@tanstack/react-query";
import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { HeroUINativeProvider } from "heroui-native";
import { useEffect } from "react";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { SafeAreaListener } from "react-native-safe-area-context";
import { Uniwind } from "uniwind";

import { LocationProvider } from "@/context/location/LocationContext";
import useUserLocation from "@/hooks/useUserLocation";
import { queryClient } from "@/services/queryClient";
import { satelliteStyleQuery } from "@/services/satelliteStyle";
import { fonts } from "@/styles/fonts";
import { colors } from "@/styles/theme";

SplashScreen.preventAutoHideAsync();
// Light theme only — HeroUI reads its colors from the Uniwind theme.
Uniwind.setTheme("light");
// Start downloading the satellite map style now, so the trip screen rarely
// waits for it. Errors are handled there (it retries and shows them);
// prefetchQuery never throws.
queryClient.prefetchQuery(satelliteStyleQuery);

// Hides HeroUI's "Styling Principles" info log on every app start.
const heroUIConfig = { devInfo: { stylingPrinciples: false } };

// Hides the splash screen once the launch location check is done, so Home
// doesn't flash up before the app decides to skip it for the map.
function HideSplashWhenReady() {
  const { launchReady } = useUserLocation();
  useEffect(() => {
    if (launchReady !== null) SplashScreen.hideAsync();
  }, [launchReady]);
  return null;
}

export default function RootLayout() {
  const [loaded, error] = useFonts(fonts);

  if (!loaded && !error) {
    return null;
  }

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      {/* Feeds notch / home-bar sizes to Uniwind so pt-safe, pb-safe, etc. work. */}
      <SafeAreaListener
        style={{ flex: 1 }}
        onChange={({ insets }) => Uniwind.updateInsets(insets)}
      >
        <HeroUINativeProvider config={heroUIConfig}>
          {/* Caches API results (routes) for every screen. */}
          <QueryClientProvider client={queryClient}>
            <LocationProvider>
              <HideSplashWhenReady />
              <Stack
                screenOptions={{
                  headerShown: false,
                  animation: "none",
                  contentStyle: { backgroundColor: colors.brand.gray },
                }}
              />
            </LocationProvider>
          </QueryClientProvider>
        </HeroUINativeProvider>
      </SafeAreaListener>
    </GestureHandlerRootView>
  );
}
