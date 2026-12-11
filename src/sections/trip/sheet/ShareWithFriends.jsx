import { ChevronRight, UsersRound } from "lucide-react-native";
import { Pressable, Text, View } from "react-native";

// Row under the running trip's Stop: share the live trip with friends.
// UI only for now; onPress does nothing until sharing is built.
export default function ShareWithFriends({ onPress }) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel="Share with friends"
      className="flex-row items-center gap-3 rounded-2xl bg-black/5 px-4 py-3 active:opacity-70"
    >
      <View className="h-10 w-10 items-center justify-center rounded-full bg-brand-white">
        <UsersRound size={20} color="#000000" strokeWidth={1.75} />
      </View>
      <View className="flex-1 gap-0.5">
        <Text
          numberOfLines={1}
          className="font-helvetica-medium text-base text-brand-black"
        >
          Share with friends
        </Text>
        <Text
          numberOfLines={1}
          className="font-helvetica text-sm text-black/50"
        >
          Let them follow this trip live
        </Text>
      </View>
      <ChevronRight size={18} color="rgba(0,0,0,0.45)" strokeWidth={1.75} />
    </Pressable>
  );
}
