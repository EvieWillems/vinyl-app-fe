import { useLogin } from "@/hooks/useLogin";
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
      <View>
        <Text>Already Logged In</Text>
        <Pressable onPress={logout}>
          <Text>Logout</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View>
      <Text>Email</Text>
      <Controller
        control={control}
        rules={{
          required: true,
          pattern: { value: /^\S+@\S+$/i, message: "must be a vaild email" },
        }}
        name="email"
        render={({ field: { onChange, onBlur, value } }) => (
          <TextInput
            style={{ borderWidth: 1, marginBottom: 10 }}
            onBlur={onBlur}
            onChangeText={onChange}
            value={value}
          />
        )}
      />

      {errors.email && <Text>A Vaild Email is Required</Text>}

      <Text>Password</Text>
      <Controller
        control={control}
        name="password"
        rules={{ required: true }}
        render={({ field: { onChange, onBlur, value } }) => (
          <TextInput
            style={{ borderWidth: 1, marginBottom: 10 }}
            onBlur={onBlur}
            onChangeText={onChange}
            value={value}
          />
        )}
      />
      {errors.password && <Text>Field can not be empty</Text>}

      <Pressable onPress={() => handleSubmit(onLogin)()}>
        <Text>Login</Text>
      </Pressable>

      <Text>{userState.status === "error" ? userState.message : ""}</Text>
    </View>
  );
}

// <Pressable onPress={() => handleSubmit(onLogin)}>
//   <Text>Login</Text>
// </Pressable>

// <Button title="Login" onPress={() => handleSubmit(onLogin)()} />
