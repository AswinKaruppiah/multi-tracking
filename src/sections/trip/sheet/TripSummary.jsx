import { CircleStop, Route } from "lucide-react-native";
import { Pressable, Text, View } from "react-native";

import { useTrip } from "@/context/trip/TripContext";
import { formatDistance, formatDuration } from "@/utils/format";

// What the sheet shows once the trip is started: the chosen route's time and
// distance, with Stop beside them.
export default function TripSummary() {
  const { routeQuery, selectedRoute, stopTrip } = useTrip();
  const route = routeQuery.data?.routes[selectedRoute];
  if (!route) return null;

  return (
    <View className="flex-row items-center gap-4">
      <View className="flex-1 gap-1">
        <Text
          numberOfLines={1}
          className="font-helvetica-medium text-2xl leading-7 text-brand-black"
        >
          {formatDuration(route.duration)}
        </Text>
        <View className="flex-row items-center gap-1.5">
          <Route size={14} color="rgba(0,0,0,0.45)" strokeWidth={1.75} />
          <Text
            numberOfLines={1}
            className="font-helvetica text-sm text-black/50"
          >
            {formatDistance(route.distance)}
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
