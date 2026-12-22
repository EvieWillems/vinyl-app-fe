import { useLogin } from "@/hooks/useLogin";
import { useState } from "react";
import { Pressable, Text, View } from "react-native";
import UserLogin from "./UserLogin";
import UserRegistration from "./UserRegistration";

export default function UserLoginAndReister() {
  const [isRegistered, setIsRegistered] = useState(true);
  const { userState, logOut } = useLogin();

  const handleClick = () => {
    if (!isRegistered) {
      setIsRegistered(true);
    } else {
      setIsRegistered(false);
    }
  };

  const logout = () => {
    logOut();
    console.log(userState);
  };

  if (userState.status === "success") {
    return (
      <View>
        <Text>Already Logged In</Text>
        <Pressable onPress={logout}>
          <Text>Logout</Text>
        </Pressable>
      </View>
    );
  }

  if (!isRegistered) {
    return (
      <View>
        <UserRegistration />
        <Pressable onPress={handleClick}>
          <Text>Sign In</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View>
      <UserLogin />
      <Pressable onPress={handleClick}>
        <Text>Register</Text>
      </Pressable>
    </View>
  );
}
