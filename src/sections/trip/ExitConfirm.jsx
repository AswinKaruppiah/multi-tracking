import { router, useFocusEffect } from "expo-router";
import { Dialog } from "heroui-native";
import { LogOut, Map as MapIcon } from "lucide-react-native";
import { useCallback, useState } from "react";
import { BackHandler, Pressable, Text, View } from "react-native";

// Android back on the map, when there's no screen behind it (back would
// leave the app): ask first. Only while the map is the screen on show; on
// other tabs back works as usual.
export default function ExitConfirm() {
  const [open, setOpen] = useState(false);

  useFocusEffect(
    useCallback(() => {
      const subscription = BackHandler.addEventListener(
        "hardwareBackPress",
        () => {
          if (router.canGoBack()) return false; // normal back
          setOpen(true);
          return true; // handled: don't leave yet
        },
      );
      return () => subscription.remove();
    }, []),
  );

  return (
    <Dialog isOpen={open} onOpenChange={setOpen}>
      <Dialog.Portal>
        <Dialog.Overlay />
        <Dialog.Content className="mx-2 items-center rounded-[32px] bg-brand-white px-6 pt-8 pb-6">
          {/* Door icon in a soft red circle. */}
          <View
            className="items-center justify-center bg-red-50"
            style={{ width: 72, height: 72, borderRadius: 36 }}
          >
            <LogOut size={30} color="#DC2626" strokeWidth={1.75} />
          </View>

          <Dialog.Title className="mt-5 text-center font-helvetica-medium text-2xl text-brand-black">
            Leave the app?
          </Dialog.Title>
          <Dialog.Description className="mt-2 text-center font-helvetica text-base leading-6 text-black/50">
            You can come back any time. A trip in progress will stop.
          </Dialog.Description>

          <View className="mt-8 w-full gap-3">
            <Pressable
              onPress={() => setOpen(false)}
              className="h-14 w-full flex-row items-center justify-center gap-2 rounded-full bg-brand-black active:opacity-80"
            >
              <MapIcon size={20} color="#FFFFFF" strokeWidth={1.75} />
              <Text className="font-helvetica text-base text-brand-white">
                Stay on the map
              </Text>
            </Pressable>
            <Pressable
              onPress={() => {
                // Close first: exitApp often only sends the app to the
                // background, and it would come back with the dialog open.
                setOpen(false);
                BackHandler.exitApp();
              }}
              className="h-14 w-full flex-row items-center justify-center gap-2 rounded-full bg-red-50 active:opacity-80"
            >
              <LogOut size={20} color="#DC2626" strokeWidth={1.75} />
              <Text className="font-helvetica text-base text-red-600">
                Leave
              </Text>
            </Pressable>
          </View>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog>
  );
}
