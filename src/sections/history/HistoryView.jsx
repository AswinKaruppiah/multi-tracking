import {
  Crosshair,
  History,
  MapPin,
  TriangleAlert,
} from "lucide-react-native";
import { router } from "expo-router";
import { Pressable, ScrollView, Text, View } from "react-native";

import EmptyState from "@/components/EmptyState";
import useHistory from "@/hooks/useHistory";
import { formatDateTime } from "@/utils/format";

// The History tab: the last trips started, newest first. Couldn't read them
// → a message; none yet → an empty state.
export default function HistoryView() {
  const { trips, error } = useHistory();

  if (error) {
    return (
      <EmptyState
        Icon={TriangleAlert}
        title="Couldn't load your trips"
        message="Something went wrong reading your history. Your next trip will start a new list."
      />
    );
  }

  if (trips.length === 0) {
    return (
      <EmptyState
        Icon={History}
        title="No trips yet"
        message="Start a trip and it will show here."
      />
    );
  }

  return (
    <View className="flex-1 bg-brand-white pt-safe">
      <View className="mt-12 gap-2 px-6">
        <Text className="font-helvetica-medium text-4xl text-brand-black">
          History
        </Text>
        <Text className="font-helvetica text-sm text-black/50">
          Your last {trips.length === 1 ? "trip" : `${trips.length} trips`}
        </Text>
      </View>

      <ScrollView
        className="mt-8"
        contentContainerClassName="gap-3 px-6 pb-12"
        showsVerticalScrollIndicator={false}
      >
        {trips.map((trip) => (
          <TripRow key={trip.id} {...trip} />
        ))}
      </ScrollView>
    </View>
  );
}

// One trip: a pin in a circle; the place name with when it was started;
// the pin's coordinates under them.
// Tapping it goes back to the map with a pin there.
function TripRow({ name, lngLat, startedAt }) {
  const [lng, lat] = lngLat;
  const openOnMap = () =>
    router.dismissTo({ pathname: "/trip", params: { lng, lat, name } });

  return (
    <Pressable
      onPress={openOnMap}
      className="flex-row items-center gap-4 rounded-3xl bg-black/[0.04] p-4 active:opacity-70"
    >
      <View className="h-11 w-11 items-center justify-center rounded-full bg-brand-white">
        <MapPin size={20} color="rgba(0,0,0,0.6)" strokeWidth={1.75} />
      </View>

      <View className="flex-1 gap-1">
        <View className="flex-row items-center gap-3">
          <Text
            numberOfLines={1}
            className="flex-1 font-helvetica-medium text-base text-brand-black"
          >
            {name}
          </Text>
          <Text className="font-helvetica text-xs text-black/40">
            {formatDateTime(startedAt)}
          </Text>
        </View>
        {/* Latitude first, the usual way coordinates are written. */}
        <View className="flex-row items-center gap-1.5">
          <Crosshair size={12} color="rgba(0,0,0,0.35)" strokeWidth={1.75} />
          <Text
            numberOfLines={1}
            className="font-helvetica text-xs text-black/50"
            style={{ fontVariant: ["tabular-nums"] }}
          >
            {lat.toFixed(5)}, {lng.toFixed(5)}
          </Text>
        </View>
      </View>
    </Pressable>
  );
}
