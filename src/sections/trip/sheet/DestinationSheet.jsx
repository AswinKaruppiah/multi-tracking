import { router } from "expo-router";
import { BottomSheet } from "heroui-native";
import { Navigation, Route } from "lucide-react-native";
import { useState } from "react";
import { Pressable, Text, View } from "react-native";

import Show from "@/components/Show";
import { TripPortalBridge, useTrip } from "@/context/trip/TripContext";
import useProfile from "@/hooks/useProfile";

import RouteError from "./RouteError";
import RouteHint from "./RouteHint";
import RouteOptions from "./RouteOptions";
import RouteOptionsLoading from "./RouteOptionsLoading";
import TravelModePicker from "./TravelModePicker";
import TripSummary from "./TripSummary";

// Bottom sheet for the chosen destination. Opens when a pin is dropped;
// tapping Clear removes the pin. Pick how to travel, then
// Directions draws the routes from the user to here, listed below the modes.
// No overlay, so the map behind stays usable.
export default function DestinationSheet() {
  const trip = useTrip();
  const {
    destination,
    clearDestination,
    clearStep,
    routeQuery,
    showDirections,
    started,
    startTrip,
    sheetTop,
    setSheetHeight,
  } = trip;
  const { hasProfile } = useProfile();

  // Remember the last place, so the text stays while the sheet slides away.
  const [place, setPlace] = useState(destination);
  if (destination && destination !== place) setPlace(destination);

  return (
    <BottomSheet
      isOpen={!!destination}
      // Swiped down: remove the pin too.
      onOpenChange={(open) => !open && clearDestination()}
    >
      <BottomSheet.Portal>
        {/* The portal draws outside TripProvider; pass the trip state in so
            TravelModePicker and RouteOptions can use useTrip(). */}
        <TripPortalBridge value={trip}>
          <BottomSheet.Content
            backgroundClassName="bg-brand-white"
            // Not draggable at all (dragging could leave it stuck half-way,
            // its content pushed off screen); the Clear button removes the pin.
            enablePanDownToClose={false}
            enableHandlePanningGesture={false}
            enableContentPanningGesture={false}
            handleComponent={null}
            // The sheet writes its top edge here every frame (map buttons follow
            // it) and reports its height (routes are fitted above it).
            animatedPosition={sheetTop}
            contentContainerProps={{
              onLayout: (event) =>
                setSheetHeight(event.nativeEvent.layout.height),
            }}
          >
            {/* Room at the top, now there is no handle bar. */}
            <View className="pt-4">
              {/* Once the trip is started: only its time, distance and Stop. */}
              <Show>
                <Show.If isTrue={started}>
                  <TripSummary />
                </Show.If>
                <Show.Else>
                  <BottomSheet.Title
                    numberOfLines={1}
                    className="font-helvetica-medium text-lg text-brand-black"
                  >
                    {place?.name}
                  </BottomSheet.Title>
                  <Show>
                    <Show.If isTrue={!!place?.address}>
                      <BottomSheet.Description
                        numberOfLines={1}
                        className="mt-0.5 font-helvetica text-sm text-black/50"
                      >
                        {place?.address}
                      </BottomSheet.Description>
                    </Show.If>
                  </Show>

                  <View className="mt-6 gap-2">
                    <TravelModePicker />
                    {/* TanStack's states, in order: routes (kept on screen during a
                  background refresh), first load, failed, not asked yet.
                  All four are the same height, so the sheet never resizes
                  and the buttons below stay put. */}
                    <Show>
                      <Show.If isTrue={!!routeQuery.data}>
                        <RouteOptions />
                      </Show.If>
                      <Show.ElseIf isTrue={routeQuery.isLoading}>
                        <RouteOptionsLoading />
                      </Show.ElseIf>
                      <Show.ElseIf isTrue={routeQuery.isError}>
                        <RouteError />
                      </Show.ElseIf>
                      <Show.Else>
                        <RouteHint />
                      </Show.Else>
                    </Show>
                  </View>

                  <View className="mt-7 flex-row gap-3">
                    <Pressable
                      // Routes first, then the pin on the next tap.
                      onPress={clearStep}
                      className="h-12 flex-1 items-center justify-center rounded-full bg-red-50 active:opacity-80"
                    >
                      <Text className="font-helvetica text-base text-red-600">
                        Clear
                      </Text>
                    </Pressable>
                    {/* Directions until routes are shown, then Start. */}
                    <Show>
                      <Show.If isTrue={!!routeQuery.data}>
                        <Pressable
                          // No name or phone yet: fill in the profile first.
                          onPress={
                            hasProfile
                              ? startTrip
                              : () => router.push("/profile")
                          }
                          className="h-12 flex-1 flex-row items-center justify-center gap-2 rounded-full bg-brand-black active:opacity-80"
                        >
                          <Navigation
                            size={18}
                            color="#FFFFFF"
                            strokeWidth={1.75}
                          />
                          <Text className="font-helvetica text-base text-brand-white">
                            Start
                          </Text>
                        </Pressable>
                      </Show.If>
                      <Show.Else>
                        <Pressable
                          onPress={showDirections}
                          // Any request running (first load, refresh or retry).
                          disabled={routeQuery.isFetching}
                          className="h-12 flex-1 flex-row items-center justify-center gap-2 rounded-full bg-brand-black active:opacity-80"
                        >
                          <Route size={18} color="#FFFFFF" strokeWidth={1.75} />
                          <Text className="font-helvetica text-base text-brand-white">
                            <Show>
                              <Show.If isTrue={routeQuery.isLoading}>
                                Finding…
                              </Show.If>
                              <Show.Else>Directions</Show.Else>
                            </Show>
                          </Text>
                        </Pressable>
                      </Show.Else>
                    </Show>
                  </View>
                </Show.Else>
              </Show>
            </View>
          </BottomSheet.Content>
        </TripPortalBridge>
      </BottomSheet.Portal>
    </BottomSheet>
  );
}
