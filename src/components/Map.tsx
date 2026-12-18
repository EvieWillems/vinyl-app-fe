import MapView from "react-native-maps";

function App() {


  return (
  <MapView initialRegion={{latitude: 51.505, longitude: -0.09, latitudeDelta: 0.04, longitudeDelta: 0.05}} mapType="standard" zoomEnabled={true} style={{ flex: 1 }}>

    {/* {users.map((user) => (
      <Marker key={user.id} coordinate={{latitude: user.latitude, longitude: user.longitude}} pinColor="rgb(58, 123, 207)">
        <Callout> 
          <Text>@{user.username}</Text>
          <Text>{user.recordsForTrade} records for trade</Text>
        </Callout>
      </Marker>
    ))} */}
    {/* <Circle center={{latitude: 51.51, longitude: -0.2}} strokeColor="rgba(255,0,0,0.5)" radius={250}>
    </Circle> */}

</MapView>
  )
}

export default App
