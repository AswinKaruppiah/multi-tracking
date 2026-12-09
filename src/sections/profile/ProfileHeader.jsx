import { Text, View } from "react-native";

// Top of the Profile tab: a title with a line under it.
export default function ProfileHeader() {
  return (
    <View className="mt-12 gap-2">
      <Text className="font-helvetica-medium text-4xl text-brand-black">
        Your profile
      </Text>
      <Text className="font-helvetica text-sm text-black/50">
        Add your name and phone number
      </Text>
    </View>
  );
}
