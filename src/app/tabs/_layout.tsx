import { useLogin } from "@/hooks/useLogin";
import { Tabs } from "expo-router";

export default function TabLayout() {
  const { userState } = useLogin();

  if (userState.status !== "success") {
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
        <Tabs.Screen name="userLoginTab" options={{ title: "Login/SignUp" }} />

        <Tabs.Screen name="mapTab" options={{ title: "Map" }} />
      </Tabs>
    );
  } else {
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
        <Tabs.Screen name="userLoginTab" options={{ title: "Login/SignUp" }} />

        <Tabs.Screen name="recordTab" options={{ title: "My Profile" }} />
        <Tabs.Screen name="mapTab" options={{ title: "Map" }} />
      </Tabs>
    );
  }
}
