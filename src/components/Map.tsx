import { useLogin } from "@/hooks/useLogin";
import useMapData from "@/hooks/useMapDate";
import { router } from "expo-router";
import { Text } from "react-native";
import MapView, { Callout, Marker } from "react-native-maps";

export default function Map() {
  const { userState } = useLogin();
  const mapDataState = useMapData(userState);

  if (mapDataState.status === "success") {
    if (userState.status === "success") {
      return (
        <MapView key="logged-in"
          region={{
            latitude: mapDataState.content.users[0].lat,
            longitude: mapDataState.content.users[0].long,
            latitudeDelta: 0.04,
            longitudeDelta: 0.05,
          }}
          mapType="standard"
          zoomEnabled={true}
          style={{ flex: 1 }}
        >
          {mapDataState.content.users.map((user, index) => (
            <Marker onCalloutPress={() => router.push({
                                          pathname: "/userCollection",
                                          params: { userId: user.id, username: user.username },
                                    })}
              key={user.id}
              coordinate={{ latitude: user.lat, longitude: user.long }}
              pinColor={index === 0 ? "public" in user ? "rgb(167, 154, 120)": "rgb(236, 181, 30)" : "rgb(58, 123, 207)"}
            >
              <Callout>
                <Text>@{user.username}</Text>
                <Text>{index === 0 ? "You" : "See their collection"}</Text>
              </Callout>
            </Marker>
          ))}
        </MapView>
      );
    }
    if (userState.status === "anonymous") {
      return (
        <MapView key="logged-out"
          initialRegion={{
            latitude: 51.4779,
            longitude: -0.0015,
            latitudeDelta: 0.04,
            longitudeDelta: 0.05,
          }}
          mapType="standard"
          zoomEnabled={true}
          style={{ flex: 1 }}
        >
          {mapDataState.content.users.map((user) => (
            <Marker onCalloutPress={() => router.push({
                                          pathname: "/userCollection",
                                          params: { userId: user.id, username: user.username },
                                    })}
              key={user.id}
              coordinate={{ latitude: user.lat, longitude: user.long }}
              pinColor="rgb(58, 123, 207)"
            >
              <Callout>
                <Text>@{user.username}</Text>
              </Callout>
            </Marker>
          ))}
        </MapView>
      );
    }
  } else if (mapDataState.status === "loading") {
    return <Text>Loading Map...</Text>;
  } else if (mapDataState.status === "error") {
    return <Text>{mapDataState.message}</Text>;
  }
}
