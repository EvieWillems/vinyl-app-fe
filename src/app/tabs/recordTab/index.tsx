import UserProfile from "@/components/UserProfile";
import { useLogin } from "@/hooks/useLogin";
import { Text, View } from "react-native";

export default function recordTab() {
  const { userState } = useLogin();

  if (userState.status === "success") {
    const userId = String(userState.user.id);

    return (
      <View>
        <UserProfile />
      </View>
    );
  }

  return <Text>You must be logged in</Text>;
}
