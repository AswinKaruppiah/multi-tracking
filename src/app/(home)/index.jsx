import { Redirect } from "expo-router";

import useUserLocation from "@/hooks/useUserLocation";
import HomePage from "@/pages/home";

// Location already working at launch: skip Home and open the map (replacing
// Home, so back from the map leaves the app). Otherwise Home, whose Get
// Started asks for and fixes location. Nothing while the check runs; the
// splash screen is still up then.
export default function HomeScreen() {
  const { launchReady } = useUserLocation();
  if (launchReady === null) return null;
  if (launchReady) return <Redirect href="/trip" />;
  return <HomePage />;
}
