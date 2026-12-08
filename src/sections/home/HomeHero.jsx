import { Camera, Map, Marker } from "@maplibre/maplibre-react-native";
import { Text, View } from "react-native";

import UserDot from "@/components/UserDot";
import { INDIA_BOUNDS, MAP_STYLE } from "@/constants/map";

export default function HomeHero({ userLngLat }) {
  return (
    <View className="flex-[7] overflow-hidden rounded-b-[32px]">
      {/* TextureView so the rounded corners clip the map on Android. */}
      <Map
        mapStyle={MAP_STYLE}
        androidView="texture"
        // Just a backdrop: no panning, zooming, rotating or tilting by hand.
        // The camera below still moves to the user on its own.
        dragPan={false}
        touchZoom={false}
        doubleTapZoom={false}
        doubleTapHoldZoom={false}
        touchRotate={false}
        touchPitch={false}
        logo={false}
        compass={false}
        attribution={false}
      >
        <Camera
          // Whole of India until the user is found.
          initialViewState={{ bounds: INDIA_BOUNDS }}
          // Zoom and tilt only once there's a user to fly to, so they
          // don't zoom into the middle of India first.
          center={userLngLat ?? undefined}
          zoom={userLngLat ? 15 : undefined}
          pitch={userLngLat ? 60 : undefined}
          // Animate camera changes instead of jumping.
          duration={1500}
          easing="fly"
        />

        {userLngLat && (
          <Marker lngLat={userLngLat}>
            <UserDot />
          </Marker>
        )}
      </Map>

      {/* Replaces the hidden ⓘ button — OpenStreetMap's licence requires visible credit. */}
      <Text
        pointerEvents="none"
        className="absolute bottom-3 right-8 text-[10px] text-black/60"
      >
        © OpenStreetMap
      </Text>
    </View>
  );
}
