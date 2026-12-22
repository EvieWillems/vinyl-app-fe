import RecordList from "@/components/RecordList";
import UserProfile from "@/components/UserProfile";
import { useLogin } from "@/hooks/useLogin";
import { Link } from "expo-router";
import { Pressable, Text, View } from "react-native";

export default function recordTab() {
  const { userState } = useLogin();

  if (userState.status !== "success") {
    return (
      <Link href="/tabs/userLoginTab" asChild>
        <Pressable>
          <Text>Login Required</Text>
        </Pressable>
      </Link>
    );
  }

  return (
    <View>
      <UserProfile />
      <RecordList userId={String(userState.user.id)} />
    </View>
  );
}
