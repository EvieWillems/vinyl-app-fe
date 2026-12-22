import { useLogin } from "@/hooks/useLogin";
import { Checkbox } from "expo-checkbox";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";

type RegisterForm = {
  name: string;
  email: string;
  username: string;
  password: string;
  address: string;
};

export default function UserRegistration() {
  const { userRegister, userState } = useLogin();
  const [isChecked, setIsChecked] = useState(false);

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterForm>({
    defaultValues: { email: "", password: "" },
  });

  const onSubmit = (data: RegisterForm) => {
    console.log(data);
    userRegister(
      data.name,
      data.email,
      data.username,
      data.password,
      data.address,
      isChecked,
    );
  };

  if (userState.status === "success") {
    return <Text>Registration was successful</Text>;
  }

  return (
    <View>
      <Text>Name</Text>
      <Controller
        control={control}
        rules={{ required: true }}
        name="name"
        render={({ field: { onChange, onBlur, value } }) => (
          <TextInput
            style={{ borderWidth: 1, marginBottom: 10 }}
            placeholder="name"
            onBlur={onBlur}
            onChangeText={onChange}
            value={value}
          />
        )}
      />
      {errors.name && <Text>Field can not be empty</Text>}

      <Text>Email</Text>
      <Controller
        control={control}
        name="email"
        rules={{
          required: true,
          pattern: { value: /^\S+@\S+$/i, message: "must be a vaild email" },
        }}
        render={({ field: { onChange, onBlur, value } }) => (
          <TextInput
            style={{ borderWidth: 1, marginBottom: 10 }}
            placeholder="email"
            onBlur={onBlur}
            onChangeText={onChange}
            value={value}
          />
        )}
      />
      {errors.email && <Text>A Vaild Email is Required</Text>}

      <Text>username</Text>
      <Controller
        control={control}
        name="username"
        rules={{ required: true }}
        render={({ field: { onChange, onBlur, value } }) => (
          <TextInput
            style={{ borderWidth: 1, marginBottom: 10 }}
            placeholder="password"
            onBlur={onBlur}
            onChangeText={onChange}
            value={value}
          />
        )}
      />
      {errors.username && <Text>Field can not be empty</Text>}

      <Text>Password</Text>
      <Controller
        control={control}
        name="password"
        rules={{ required: true }}
        render={({ field: { onChange, onBlur, value } }) => (
          <TextInput
            style={{ borderWidth: 1, marginBottom: 10 }}
            placeholder="password"
            onBlur={onBlur}
            onChangeText={onChange}
            value={value}
          />
        )}
      />
      {errors.password && <Text>Field can not be empty</Text>}

      <Text>Address</Text>
      <Controller
        control={control}
        name="address"
        rules={{ required: true }}
        render={({ field: { onChange, onBlur, value } }) => (
          <TextInput
            style={{ borderWidth: 1, marginBottom: 10 }}
            placeholder="password"
            onBlur={onBlur}
            onChangeText={onChange}
            value={value}
          />
        )}
      />
      {errors.address && <Text>Field can not be empty</Text>}
      <Text>Set profile to Public</Text>
      <View style={styles.section}>
        <Checkbox
          style={styles.checkbox}
          value={isChecked}
          onValueChange={setIsChecked}
          color={isChecked ? "#4630EB" : undefined}
        />
      </View>

      <Pressable onPress={() => handleSubmit(onSubmit)()}>
        <Text>Register as a User</Text>
      </Pressable>

      <Text>{userState.status === "error" ? userState.message : ""}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    flexDirection: "row",
    alignItems: "center",
  },

  checkbox: {
    margin: 8,
  },
});
