import { useLogin } from "@/hooks/useLogin";
import { useState } from "react";
import { Pressable, Text, View } from "react-native";
import UserLogin from "./UserLogin";
import UserRegistration from "./UserRegistration";

export default function UserLoginAndRegister() {
  const [isRegistered, setIsRegistered] = useState(true);
  const { userState } = useLogin();

  const handleClick = () => {
    if (!isRegistered) {
      setIsRegistered(true);
    } else {
      setIsRegistered(false);
    }
  };

  if (!isRegistered) {
    return (
      <View>
        <UserRegistration />
        <Pressable onPress={handleClick}>
          {userState.status !== "success" ? <Text>Sign In</Text> : ""}
        </Pressable>
      </View>
    );
  }

  return (
    <View>
      <UserLogin />
      <Pressable onPress={handleClick}>
        {userState.status !== "success" ? <Text>Register</Text> : ""}
      </Pressable>
    </View>
  );
}
