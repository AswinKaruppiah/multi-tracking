import { useTrip } from "@/context/trip/TripContext";
import useFriends from "@/hooks/useFriends";

// "Show all friends on map": fits every friend and their route still ahead,
// this phone's route and the pin. This phone's route starts where it is
// (before Start: from here to the pin; after: `ahead`, from its spot on the
// route), so it covers this phone too. Used in the trip sheet, which draws
// outside LocationProvider, so it doesn't read the GPS position itself.
//   canFit   at least one friend is on the map (has a position)
//   fitAll() does it
export default function useFitAllFriends() {
  const friends = useFriends();
  const { fitOnMap, ahead, routeQuery, selectedRoute, destination } = useTrip();
  const myRoute =
    ahead ?? routeQuery.data?.routes[selectedRoute]?.geometry.coordinates;

  const fitAll = () => {
    const points = [destination?.lngLat];
    if (myRoute) points.push(...myRoute);
    for (const friend of friends) {
      points.push(friend.lngLat);
      if (friend.ahead) points.push(...friend.ahead);
    }
    fitOnMap(points);
  };

  return { canFit: friends.length > 0, fitAll };
}
