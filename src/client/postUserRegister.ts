import { apiGet } from "@/client/client";
import { RegisterUserResponse } from "@/types/types";

export default function postUserRegister(
  name: string,
  email: string,
  username: string,
  password: string,
  address: string,
  is_public: boolean,
) {
  const userRegister = apiGet<{ user: RegisterUserResponse }>(
    "/api/auth/register",
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name,
        email,
        username,
        password,
        address,
        is_public,
      }),
    },
  );
  return userRegister;
}
