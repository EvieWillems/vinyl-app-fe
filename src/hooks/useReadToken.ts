import { readToken } from "@/Authentication/TokenManger";
import { useEffect, useState } from "react";

export function useReadToken() {
  const [tokenState, setTokenState] = useState("");
  useEffect(() => {
    const loadToken = async () => {
      try {
        const jwtToken = await readToken();
        if (!jwtToken) {
          throw new Error();
        }
        setTokenState(jwtToken);
      } catch (err) {
        setTokenState("");
      }
    };
    loadToken();
  }, []);
  return tokenState;
}
