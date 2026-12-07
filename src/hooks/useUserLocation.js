import { useContext } from "react";

import { LocationContext } from "@/context/location/LocationContext";

// { userLngLat, userCourse, userSpeed, locating, locateUser, watchUser,
//   launchReady } — shared across all screens.
export default function useUserLocation() {
  const context = useContext(LocationContext);
  if (!context) {
    throw new Error("useUserLocation must be used inside LocationProvider");
  }
  return context;
}
