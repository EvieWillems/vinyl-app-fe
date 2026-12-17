import { useReadToken } from "@/hooks/useReadToken";
import useUserProfile from "@/hooks/useUserProfile";
import { Text, View } from "react-native";

export default function UserProfile() {
  const tokenState = useReadToken();

  if (!tokenState) {
    return <Text>Login is Required</Text>;
  }

  const userProfileState = useUserProfile(tokenState);

  if (userProfileState.status === "loading") {
    return <Text>Loading User Profile</Text>;
  }

  if (userProfileState.status === "success") {
    return (
      <View>
        <Text>{userProfileState.content.user.username}</Text>
        <Text>{userProfileState.content.user.email}</Text>
      </View>
    );
  }
  if (userProfileState.status === "error") {
    return <Text>{userProfileState.message}</Text>;
  }
}
