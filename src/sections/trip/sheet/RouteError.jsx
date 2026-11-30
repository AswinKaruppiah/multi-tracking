import { RotateCw } from "lucide-react-native";
import { Pressable, Text, View } from "react-native";

import Show from "@/components/Show";
import { useTrip } from "@/context/trip/TripContext";
import { isNetworkError } from "@/services/routing";

// Shown in place of the route cards when finding routes failed (after its
// retry). Try again re-runs the same request with TanStack's refetch().
export default function RouteError() {
  const { routeQuery } = useTrip();
  // While retrying, TanStack keeps the error (isLoading stays false), so
  // isFetching is what tells us a retry is running.
  const { error, refetch, isFetching } = routeQuery;

  const message = isNetworkError(error)
    ? "No internet connection"
    : "Couldn't find a route to this spot";

  return (
    // min-h-[72px]: same height as the route cards, so the sheet doesn't jump.
    <View className="min-h-[72px] flex-row items-center gap-3 rounded-2xl bg-red-50 px-3 py-2.5">
      <Text
        numberOfLines={2}
        className="flex-1 font-helvetica text-sm text-red-600"
      >
        {message}
      </Text>
      <Pressable
        onPress={() => refetch()}
        disabled={isFetching}
        accessibilityRole="button"
        className={`h-9 flex-row items-center gap-1.5 rounded-full bg-brand-white px-3 active:opacity-70 ${
          isFetching ? "opacity-60" : ""
        }`}
      >
        <RotateCw size={14} color="#DC2626" strokeWidth={2} />
        <Text className="font-helvetica-medium text-sm text-red-600">
          <Show>
            <Show.If isTrue={isFetching}>Trying…</Show.If>
            <Show.Else>Try again</Show.Else>
          </Show>
        </Text>
      </Pressable>
    </View>
  );
}
