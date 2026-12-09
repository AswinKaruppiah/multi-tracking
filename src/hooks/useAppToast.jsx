import { useToast } from "heroui-native";
import { useMemo } from "react";

import AppToast from "@/components/AppToast";

// HeroUI's useToast, but every toast is drawn as the app's own AppToast.
// Same call as before: toast.show({ variant, label, description,
// actionLabel, onActionPress, duration }).
export default function useAppToast() {
  const { toast } = useToast();

  return useMemo(
    () => ({
      toast: {
        ...toast,
        show: ({ duration, ...options }) =>
          toast.show({
            duration,
            component: (props) => <AppToast {...props} {...options} />,
          }),
      },
    }),
    [toast],
  );
}
