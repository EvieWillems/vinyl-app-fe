import useUserProfile from "@/hooks/useUserProfile";
import { Link } from "expo-router";
import { Pressable, Text, View } from "react-native";
import PrivacyToggle from "./PrivacyToggle";

export default function UserProfile() {
  const { userProfileState, refetch } = useUserProfile();

  if (userProfileState.status === "loading") {
    return <Text>Loading User Profile</Text>;
  }

  if (userProfileState.status === "success") {
    return (
      <View>
        <Text>Username: {userProfileState.content.user.username}</Text>
        <Text>Email: {userProfileState.content.user.email}</Text>
        <PrivacyToggle initialValue={userProfileState.content.user.is_public} />
      </View>
    );
  }

  if (userProfileState.status === "error" && userProfileState.code === 401) {
    return (
      <View>
        <Text>{userProfileState.message}</Text>;
        <Link href="/tabs/userLoginTab" asChild>
          <Pressable>
            <Text>Back to Login</Text>
          </Pressable>
        </Link>
      </View>
    );
  } else {
    return (
      <View>
        <Text>{userProfileState.message}</Text>;
        <Pressable onPress={refetch}>
          <Text>Retry</Text>
        </Pressable>
      </View>
    );
  }
}
