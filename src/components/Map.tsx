import { useLogin } from "@/hooks/useLogin";
import useMapData from "@/hooks/useMapDate";
import { Text } from "react-native";
import MapView, { Callout, Marker } from "react-native-maps";

export default function Map() {

  const mapDataState = useMapData()
  const {userState} = useLogin()
  console.log("mapDataState:", mapDataState);
  if (mapDataState.status === "success") {
    return (
    <MapView initialRegion={userState.status === "success" ? {latitude: mapDataState.content.users[0].lat, longitude: mapDataState.content.users[0].long, latitudeDelta: 0.04, longitudeDelta: 0.05}
    : {latitude: 51.4779, longitude:-0.0015, latitudeDelta: 0.04, longitudeDelta: 0.05}}
   mapType="standard" zoomEnabled={true} style={{ flex: 1 }}>

      {mapDataState.content.users.map((user) => (
        <Marker key={user.id} coordinate={{latitude: user.lat, longitude: user.long}} pinColor="rgb(58, 123, 207)">
          <Callout> 
            <Text>@{user.username}</Text>
          </Callout>
        </Marker>
      ))
  }
  </MapView>
  )} else if (mapDataState.status === "loading") {
    return (
      <Text>Loading Map...</Text>
    )
  } return (
    <Text>{mapDataState.message}</Text>
  )
}


