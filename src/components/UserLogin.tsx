import { useLogin } from "@/hooks/useLogin";
import { Controller, useForm } from "react-hook-form";
import { Pressable, TextInput, View } from "react-native";

type FormData = {
  email: string;
  password: string;
};

export default function UserLogin() {
  const { userLogin } = useLogin();

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    defaultValues: {
      email: "email",
      password: "password",
    },
  });

  const onLogin = (data: FormData) => {
    console.log(data);
    userLogin(data.email, data.password);
  };

  return (
    <View>
      <Controller
        control={control}
        rules={{ required: true }}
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

      <Pressable
        onPress={handleSubmit((data) => {
          onLogin;
        })}
      >
        <Text>login</Text>
      </Pressable>
    </View>
  );
}
