import { useLogin } from "@/hooks/useLogin";
import { styles } from "@/styles/authStyles";
import { Checkbox } from "expo-checkbox";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { Pressable, ScrollView, Text, TextInput, View } from "react-native";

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
    return (
      <View>
        <Text>Registration was successful</Text>
      </View>
    )
  }

  return (
    <ScrollView
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
    >
      <View style={styles.field}>
        <Text style={styles.label}>Name</Text>
        <Controller
          control={control}
          rules={{ required: true }}
          name="name"
          render={({ field: { onChange, onBlur, value } }) => (
            <TextInput
              style={styles.input}
              placeholder="name"
              onBlur={onBlur}
              onChangeText={onChange}
              value={value}
            />
          )}
        />
        {errors.name && <Text style={styles.error}>Field can not be empty</Text>}
      </View>

      <View style={styles.field}>
        <Text style={styles.label}>Email</Text>
        <Controller
          control={control}
          name="email"
          rules={{
            required: true,
            pattern: { value: /^\S+@\S+$/i, message: "must be a vaild email" },
          }}
          render={({ field: { onChange, onBlur, value } }) => (
            <TextInput
              style={styles.input}
              placeholder="email"
              onBlur={onBlur}
              onChangeText={onChange}
              value={value}
            />
          )}
        />
        {errors.email && <Text style={styles.error}>A Vaild Email is Required</Text>}
      </View>

      <View style={styles.field}>
        <Text style={styles.label}>username</Text>
        <Controller
          control={control}
          name="username"
          rules={{ required: true }}
          render={({ field: { onChange, onBlur, value } }) => (
            <TextInput
              style={styles.input}
              placeholder="username"
              onBlur={onBlur}
              onChangeText={onChange}
              value={value}
              autoCorrect={false}
              autoCapitalize="none"
            />
          )}
        />
        {errors.username && <Text style={styles.error}>Field can not be empty</Text>}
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
              placeholder="password"
              onBlur={onBlur}
              onChangeText={onChange}
              value={value}
              secureTextEntry
              autoCorrect={false}
              autoCapitalize="none"
            />
          )}
        />
        {errors.password && <Text style={styles.error}>Field can not be empty</Text>}
      </View>

      <View style={styles.field}>
        <Text style={styles.label}>Address</Text>
        <Controller
          control={control}
          name="address"
          rules={{ required: true }}
          render={({ field: { onChange, onBlur, value } }) => (
            <TextInput
              style={styles.input}
              placeholder="address"
              onBlur={onBlur}
              onChangeText={onChange}
              value={value}
            />
          )}
        />
        {errors.address && <Text style={styles.error}>Field can not be empty</Text>}
      </View>

      <View style={styles.section}>
        <Text style={styles.label}>Set profile to Public</Text>
        <Checkbox
          style={styles.checkbox}
          value={isChecked}
          onValueChange={setIsChecked}
          color={isChecked ? "#4630EB" : undefined}
        />
      </View>

      <Pressable style={styles.button} onPress={() => handleSubmit(onSubmit)()}>
        <Text style={styles.buttonText}>Register as a User</Text>
      </Pressable>

      <Text style={styles.error}>
        {userState.status === "error" ? userState.message : ""}
      </Text>
    </ScrollView>
  );
}
