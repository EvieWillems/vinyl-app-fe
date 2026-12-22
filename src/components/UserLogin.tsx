import { useLogin } from "@/hooks/useLogin";
import { styles } from "@/styles/authStyles";
import { Controller, useForm } from "react-hook-form";
import { Pressable, Text, TextInput, View } from "react-native";

type FormData = {
  email: string;
  password: string;
};

export default function UserLogin() {
  const { userLogin, userState, logOut } = useLogin();

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onLogin = (data: FormData) => {
    console.log(data);
    userLogin(data.email, data.password);
  };

  const logout = () => {
    logOut();
    console.log(userState);
  };

    if (userState.status === "success") {
    return (
      <View style={styles.content}>
        <Text style={styles.message}>Already Logged In</Text>
        <Pressable style={styles.button} onPress={logout}>
          <Text style={styles.buttonText}>Logout</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={styles.content}>
      <View style={styles.field}>
        <Text style={styles.label}>Email</Text>
        <Controller
          control={control}
          rules={{
            required: true,
            pattern: { value: /^\S+@\S+$/i, message: "must be a vaild email" },
          }}
          name="email"
          render={({ field: { onChange, onBlur, value } }) => (
            <TextInput
              style={styles.input}
              onBlur={onBlur}
              onChangeText={onChange}
              value={value}
            />
          )}
        />
      </View>

      <View style={styles.field}>
        <Text style={styles.label}>Password</Text>
        <Controller
          control={control}
          name="password"
          rules={{ required: true }}
          render={({ field: { onChange, onBlur, value } }) => (
            <TextInput
              style={styles.input}
              secureTextEntry
              autoCapitalize="none"
              autoCorrect={false}
              textContentType="password"
              onBlur={onBlur}
              onChangeText={onChange}
              value={value}
            />
          )}
        />
      </View>

      <Pressable style={styles.button} onPress={() => handleSubmit(onLogin)()}>
        <Text style={styles.buttonText}>Login</Text>
      </Pressable>
    </View>
  );
}

// <Pressable onPress={() => handleSubmit(onLogin)}>
//   <Text>Login</Text>
// </Pressable>

// <Button title="Login" onPress={() => handleSubmit(onLogin)()} />
