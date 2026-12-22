import { useState } from "react";
import { Pressable, Text, View } from "react-native";
import UserLogin from "./UserLogin";
import UserRegistration from "./UserRegistration";

export default function UserLoginAndRegister() {
  const [isRegistered, setIsRegistered] = useState(true);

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
