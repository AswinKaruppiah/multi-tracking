import { ScrollView, Text, View } from "react-native";

import Show from "@/components/Show";

// Everyone in the room: first letter in a circle, name ("You" for this
// phone), a Host tag, and whether they're connected right now.
export default function RoomMembers({ members, myPhone }) {
  return (
    <ScrollView contentContainerClassName="gap-2">
      {members.map((member) => (
        <View
          key={member.phone}
          className="flex-row items-center gap-3 rounded-2xl bg-black/5 px-4 py-3"
        >
          <View className="h-10 w-10 items-center justify-center rounded-full bg-brand-white">
            <Text className="font-helvetica-medium text-base text-brand-black">
              {member.name.charAt(0).toUpperCase()}
            </Text>
          </View>

          <View className="flex-1 gap-0.5">
            <View className="flex-row items-center gap-2">
              <Text
                numberOfLines={1}
                className="shrink font-helvetica-medium text-base text-brand-black"
              >
                {member.phone === myPhone
                  ? `${member.name} (You)`
                  : member.name}
              </Text>
              <Show>
                <Show.If isTrue={member.host}>
                  <View className="rounded-full bg-brand-black px-2 py-0.5">
                    <Text className="font-helvetica text-xs text-brand-white">
                      Host
                    </Text>
                  </View>
                </Show.If>
              </Show>
            </View>
            <Text
              numberOfLines={1}
              className="font-helvetica text-sm text-black/50"
            >
              {member.phone}
            </Text>
          </View>

          <View className="flex-row items-center gap-1.5">
            <View
              className={`h-2 w-2 rounded-full ${
                member.isActive ? "bg-green-500" : "bg-black/20"
              }`}
            />
            <Text className="font-helvetica text-xs text-black/50">
              {member.isActive ? "Online" : "Offline"}
            </Text>
          </View>
        </View>
      ))}
    </ScrollView>
  );
}
