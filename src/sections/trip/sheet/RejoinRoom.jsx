import { router } from "expo-router";
import { ChevronRight, RotateCcw } from "lucide-react-native";
import { Pressable, Text, View } from "react-native";

import Show from "@/components/Show";
import useCreateRoom from "@/hooks/useCreateRoom";

import RoomCodeLoading from "./RoomCodeLoading";
import { RoomCode } from "./ShareWithFriends";

// Before Start, once a pin is dropped: back into the last room this phone
// hosted, so friends keep the same code. A skeleton while it loads, then the
// room code. Nothing if this phone hasn't hosted a room yet.
export default function RejoinRoom() {
  const { rejoinCode, rejoinRoom, code, isPending } = useCreateRoom();
  if (!code && !isPending && !rejoinCode) return null;

  return (
    <View className="mt-4">
      <Show>
        <Show.If isTrue={!!code}>
          <RoomCode code={code} />
        </Show.If>
        <Show.ElseIf isTrue={isPending}>
          <RoomCodeLoading />
        </Show.ElseIf>
        <Show.ElseIf isTrue={!!rejoinCode}>
          {/* View all: the Room tab, with every recent room. */}
          <View className="mb-2 flex-row items-center justify-between px-1">
            <Text className="font-helvetica text-xs text-black/50">
              Your last room
            </Text>
            <Pressable
              onPress={() => router.push("/room")}
              accessibilityRole="link"
              hitSlop={8}
              className="active:opacity-60"
            >
              <Text className="font-helvetica-medium text-xs text-brand-black">
                View all
              </Text>
            </Pressable>
          </View>
          <Pressable
            onPress={rejoinRoom}
            accessibilityRole="button"
            accessibilityLabel={`Rejoin room ${rejoinCode}`}
            className="flex-row items-center gap-3 rounded-2xl bg-black/5 px-4 py-3 active:opacity-70"
          >
            <View className="h-10 w-10 items-center justify-center rounded-full bg-brand-white">
              <RotateCcw size={20} color="#000000" strokeWidth={1.75} />
            </View>
            <View className="flex-1 gap-0.5">
              <Text
                numberOfLines={1}
                className="font-helvetica-medium text-base text-brand-black"
              >
                Rejoin room {rejoinCode}
              </Text>
              <Text
                numberOfLines={1}
                className="font-helvetica text-sm text-black/50"
              >
                Friends keep the same code
              </Text>
            </View>
            <ChevronRight
              size={18}
              color="rgba(0,0,0,0.45)"
              strokeWidth={1.75}
            />
          </Pressable>
        </Show.ElseIf>
      </Show>
    </View>
  );
}
