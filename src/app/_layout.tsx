import { UserProvider } from "@/components/UserProvider";
import { Stack } from "expo-router";

export default function Layout() {
  return (
    <UserProvider>
      <Stack>
        <Stack.Screen name="tabs" options={{ headerShown: false }} />
        <Stack.Screen name="records/[id]" options={{ title: "Record" }} />
      </Stack>
    </UserProvider>
  );
}
