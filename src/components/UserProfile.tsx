import useUserProfile from "@/hooks/useUserProfile";
import { Text, View } from "react-native";

export default function UserProfile() {
  const userProfileState = useUserProfile();

  if (userProfileState.status === "loading") {
    return <Text>Loading User Profile</Text>;
  }

  if (userProfileState.status === "success") {
    return (
      <View>
        <Text>Username: {userProfileState.content.user.username}</Text>
        <Text>Email: {userProfileState.content.user.email}</Text>
      </View>
    );
  }
  if (userProfileState.status === "error") {
    return <Text>{userProfileState.message}</Text>;
  }
}
