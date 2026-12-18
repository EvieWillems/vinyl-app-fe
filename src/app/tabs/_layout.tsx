import { Tabs } from "expo-router";

export default function TabLayout() {
  return (
    <Tabs screenOptions={{ tabBarActiveTintColor: "blue" }}>
      <Tabs.Screen
        name="index"
        options={{
          title: "Feed",
        }}
      />
      <Tabs.Screen
        name="scannerTab"
        options={{
          title: "Scan Record",
        }}
      />
      <Tabs.Screen name="userLoginTab" options={{ title: "User Login" }} />
      <Tabs.Screen
        name="userRegisterTab"
        options={{ title: "Register as a New User" }}
      />
      <Tabs.Screen
        name="recordTab"
        options={{ title: "User Record Collection" }}
      />
      <Tabs.Screen
        name="mapTab"
        options={{ title: "Map" }}
      />
    </Tabs>
  );
}
