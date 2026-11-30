import * as Location from "expo-location";
import { useToast } from "heroui-native";
import { createContext, useCallback, useMemo, useState } from "react";
import { Linking, Platform, ToastAndroid } from "react-native";

export const LocationContext = createContext(null);

// Below this speed (m/s, ~5 km/h) GPS direction isn't reliable.
const MIN_COURSE_SPEED = 1.4;

// Holds the user's location for the whole app, so every screen shares it.
// Asks for location only when locateUser is called (e.g. on "Start Trip").
export function LocationProvider({ children }) {
  // [longitude, latitude] of the user, once found.
  const [userLngLat, setUserLngLat] = useState(null);
  // Direction of travel from GPS, in degrees from north; null until known.
  // Only trusted while moving: when slow or stopped it jumps around, so the
  // last good one is kept.
  const [userCourse, setUserCourse] = useState(null);
  // True while waiting on the GPS fix, which can take a few seconds.
  const [locating, setLocating] = useState(false);
  const { toast } = useToast();

  // Keeps userLngLat live as the user moves. Returns a function that stops it,
  // so a screen can use it directly as its effect: useEffect(() => watchUser(), []).
  const watchUser = useCallback(() => {
    let subscription = null;
    let stopped = false;

    Location.watchPositionAsync(
      // Real-time: a new fix about every second, or after moving 1 m.
      {
        accuracy: Location.Accuracy.High,
        timeInterval: 1000,
        distanceInterval: 1,
      },
      ({ coords }) => {
        setUserLngLat([coords.longitude, coords.latitude]);
        // speed / heading are null or -1 when the phone doesn't know them.
        if (coords.speed >= MIN_COURSE_SPEED && coords.heading >= 0) {
          setUserCourse(coords.heading);
        }
      },
    )
      .then((sub) => {
        // The screen may have closed before watching started.
        if (stopped) sub.remove();
        else subscription = sub;
      })
      .catch(() => {});

    return () => {
      stopped = true;
      subscription?.remove();
    };
  }, []);

  // Resolves to [longitude, latitude], or null if location isn't available.
  const locateUser = useCallback(async () => {
    const permission = await Location.requestForegroundPermissionsAsync();
    if (permission.status !== "granted") {
      if (permission.canAskAgain) {
        // Android's own small message at the bottom, like "Copied".
        ToastAndroid.show(
          "A trip can't start without your location.",
          ToastAndroid.LONG,
        );
      } else {
        // "Don't ask again" was picked — only Settings can grant it now.
        toast.show({
          variant: "danger",
          label: "Location is off",
          description:
            "Allow location for this app in Settings to start a trip.",
          actionLabel: "Settings",
          onActionPress: ({ hide }) => {
            hide();
            Linking.openSettings();
          },
        });
      }
      return null;
    }

    const isPrecise =
      Platform.OS === "ios"
        ? permission.ios?.accuracy === "full"
        : Platform.OS === "android"
          ? permission.android?.accuracy === "fine"
          : true;

    if (!isPrecise) {
      setUserLngLat(null);
      toast.show({
        variant: "warning",
        label: "Precise location needed",
        description:
          'Turn on "Use precise location" in Settings to start a trip.',
        actionLabel: "Settings",
        onActionPress: ({ hide }) => {
          hide();
          Linking.openSettings();
        },
      });
      return null;
    }

    if (!(await Location.hasServicesEnabledAsync())) {
      if (Platform.OS === "android") {
        try {
          // Shows Android's in-app "Turn on location?" dialog.
          await Location.enableNetworkProviderAsync();
        } catch {
          ToastAndroid.show(
            "Turn on location to start a trip.",
            ToastAndroid.LONG,
          );
          return null;
        }
      } else {
        toast.show({
          variant: "warning",
          label: "Location Services are off",
          description: "Turn on Location Services in Settings to start a trip.",
        });
        return null;
      }
    }

    // Already found once — the checks above confirm it still works, so no
    // need to wait on the GPS again.
    if (userLngLat) return userLngLat;

    setLocating(true);
    try {
      // The phone's cached position is instant; a fresh GPS fix can take seconds.
      const { coords } =
        (await Location.getLastKnownPositionAsync()) ??
        (await Location.getCurrentPositionAsync());
      const lngLat = [coords.longitude, coords.latitude];
      setUserLngLat(lngLat);
      return lngLat;
    } catch {
      ToastAndroid.show(
        "Couldn't find you. Please try again in a moment.",
        ToastAndroid.LONG,
      );
      return null;
    } finally {
      setLocating(false);
    }
  }, [userLngLat, toast]);

  // Stable value, so consumers re-render only when something in it changes.
  const value = useMemo(
    () => ({ userLngLat, userCourse, locating, locateUser, watchUser }),
    [userLngLat, userCourse, locating, locateUser, watchUser],
  );

  return (
    <LocationContext.Provider value={value}>
      {children}
    </LocationContext.Provider>
  );
}
