import { UserContext } from "@/contexts/loginContext";
import { useContext } from "react";

export function useLogin() {
  const context = useContext(UserContext);

  if (context === undefined) {
    throw new Error("useUser must be used within UserProvider");
  }
  return context;
}
