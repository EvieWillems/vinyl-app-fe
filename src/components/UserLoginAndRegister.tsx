import { useLogin } from "@/hooks/useLogin";
import { styles } from "@/styles/authStyles";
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
        {userState.status !== "success" && (
          <View style={styles.footer}>
            <Pressable style={[styles.button, { backgroundColor: "#000" }]} onPress={handleClick}>
              <Text style={styles.buttonText}>Sign In</Text>
            </Pressable>
          </View>
        )}
      </View>
    );
  }

  return (
    <View>
      <UserLogin />
      {userState.status !== "success" && (
        <View style={styles.footer}>
          <Pressable style={[styles.button, { backgroundColor: "#000" }]} onPress={handleClick}>
            <Text style={styles.buttonText}>Register</Text>
          </Pressable>
        </View>
      )}
    </View>
  );
}
