import * as SecureStore from "expo-secure-store";

export async function writeToken(token: string) {
  await SecureStore.setItemAsync("token", token);
}

export async function readToken() {
  const token = await SecureStore.getItemAsync("token");
  return token;
}

export async function clearToken() {
  await SecureStore.deleteItemAsync("token");
}

// export const readToken = (): string | null => {
//   return localStorage.getItem("token");
// };

// export const writeToken = (token: string): void => {
//   localStorage.setItem("token", token);
// };

// export const clearToken = (): void => {
//   localStorage.removeItem("token");
// };
