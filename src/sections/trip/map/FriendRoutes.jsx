import { GeoJSONSource, Layer } from "@maplibre/maplibre-react-native";
import { memo, useMemo } from "react";

import {
  FRIEND_COLOR,
  FRIEND_EDGE_COLOR,
  FRIEND_OFFLINE_OPACITY,
} from "@/constants/map";

const LINE_LAYOUT = { "line-cap": "round", "line-join": "round" };

// Faded for offline friends.
const OPACITY = ["case", ["get", "offline"], FRIEND_OFFLINE_OPACITY, 1];

// Every friend's route still ahead of them, all in one source (fast however
// many friends there are): black with a white edge, as thick as this
// phone's own route (9 px edge, 6 px line). Offline friends' routes are
// faded.
//
// Always on the map (empty with no friends) and placed before RouteLine in
// TripMap: the first layer added sits lowest, so friends' routes stay under
// this phone's blue route.
function FriendRoutes({ friends }) {
  const data = useMemo(
    () => ({
      type: "FeatureCollection",
      features: friends
        .filter((friend) => friend.ahead?.length >= 2)
        .map((friend) => ({
          type: "Feature",
          properties: { offline: friend.offline },
          geometry: { type: "LineString", coordinates: friend.ahead },
        })),
    }),
    [friends],
  );

  return (
    <GeoJSONSource id="friend-routes" data={data}>
      <Layer
        id="friend-routes-outline"
        type="line"
        layout={LINE_LAYOUT}
        paint={{
          "line-color": FRIEND_EDGE_COLOR,
          "line-width": 9,
          "line-opacity": OPACITY,
        }}
      />
      <Layer
        id="friend-routes-line"
        type="line"
        layout={LINE_LAYOUT}
        paint={{
          "line-color": FRIEND_COLOR,
          "line-width": 6,
          "line-opacity": OPACITY,
        }}
      />
    </GeoJSONSource>
  );
}

export default memo(FriendRoutes);
