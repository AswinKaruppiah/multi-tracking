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
import { RoomProvider } from "@/context/room/RoomContext";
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

export default function RootLayout() {
  const [loaded, error] = useFonts(fonts);

  useEffect(() => {
    if (loaded || error) {
      SplashScreen.hideAsync();
    }
  }, [loaded, error]);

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
        {/* Caches API results (routes) for every screen. Outside HeroUI's
            provider so sheets and dialogs, drawn in HeroUI's portal host
            inside it, can use TanStack too. */}
        <QueryClientProvider client={queryClient}>
          {/* The room this phone is in (live, over a socket). Also outside
              HeroUI's provider, for the trip sheet's Create room. */}
          <RoomProvider>
            <HeroUINativeProvider config={heroUIConfig}>
              <LocationProvider>
                <Stack
                  screenOptions={{
                    headerShown: false,
                    animation: "fade",
                    contentStyle: { backgroundColor: colors.brand.gray },
                  }}
                />
              </LocationProvider>
            </HeroUINativeProvider>
          </RoomProvider>
        </QueryClientProvider>
      </SafeAreaListener>
    </GestureHandlerRootView>
  );
}
