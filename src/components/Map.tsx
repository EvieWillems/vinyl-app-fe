import { useLogin } from "@/hooks/useLogin";
import useMapData from "@/hooks/useMapDate";
import { Text } from "react-native";
import MapView, { Callout, Marker } from "react-native-maps";

export default function Map() {
  const {userState} = useLogin()
  const mapDataState = useMapData(userState)

  // refactor below to use Lar's popup and render map even if user data doesn't return
  // have separate message if no BE call was succesful, just no public users found

  if (mapDataState.status === "loading") {
    return (
      <Text>Loading Map...</Text>
    )

  } else if (mapDataState.status ==="error") {
    return (
      <Text>{mapDataState.message}</Text> 
  )}

  const users = mapDataState.content.users
  const initialRegion = userState.status === "success" && users.length > 0 
    ? {latitude: users[0].lat, longitude: users[0].long, latitudeDelta: 0.04, longitudeDelta: 0.05}
    : {latitude: 51.4779, longitude: -0.0015, latitudeDelta: 0.04, longitudeDelta: 0.05}

  return (
    <MapView initialRegion={initialRegion} mapType="standard" zoomEnabled={true} style={{ flex: 1 }}>
      {users.map((user, index) => (
        <Marker key={user.id} coordinate={{latitude: user.lat, longitude: user.long}}
          // image={require("")} maybe get a vinyl record here to replace the pin icons
          pinColor={userState.status === "success" && index === 0 ? "rgb(236, 181, 30)" : "rgb(58, 123, 207)"}>
          <Callout> 
            <Text>@{user.username}</Text>
            <Text>See Collection</Text> 
            {/* Eventually put onPress in callout for navigation to other user's record page once set up */ }
          </Callout>
        </Marker>
        ))
      }
    </MapView>
  )
}
  



