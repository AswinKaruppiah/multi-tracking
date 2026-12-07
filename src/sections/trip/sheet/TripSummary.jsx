import { CircleStop, Route } from "lucide-react-native";
import { Pressable, Text, View } from "react-native";

import { useTrip } from "@/context/trip/TripContext";
import { formatDistance, formatDuration } from "@/utils/format";

// What the sheet shows once the trip is started: the time and distance left
// (live from GPS; the route's full numbers until the first fix), with Stop
// beside them.
export default function TripSummary() {
  const { routeQuery, selectedRoute, remaining, stopTrip } = useTrip();
  const route = routeQuery.data?.routes[selectedRoute];
  if (!route) return null;
  const { distance, duration } = remaining ?? route;

  return (
    <View className="flex-row items-center gap-4">
      <View className="flex-1 gap-1">
        <Text
          numberOfLines={1}
          className="font-helvetica-medium text-2xl leading-7 text-brand-black"
        >
          {formatDuration(duration)}
        </Text>
        <View className="flex-row items-center gap-1.5">
          <Route size={14} color="rgba(0,0,0,0.45)" strokeWidth={1.75} />
          <Text
            numberOfLines={1}
            className="font-helvetica text-sm text-black/50"
          >
            {formatDistance(distance)}
          </Text>
        </View>
      </View>
      <Pressable
        onPress={stopTrip}
        className="h-12 flex-row items-center justify-center gap-2 rounded-full bg-red-50 px-6 active:opacity-80"
      >
        <CircleStop size={18} color="#DC2626" strokeWidth={1.75} />
        <Text className="font-helvetica text-base text-red-600">Stop</Text>
      </Pressable>
    </View>
  );
}
