import { apiGet } from "./client";

export default function postUserLogin(email: string, password: string) {
  const userLogin = apiGet<{ token: string }>("/api/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
  return userLogin;
}
