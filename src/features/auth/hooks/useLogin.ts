import {
  type AuthError,
  type SignInWithPasswordCredentials,
} from "@supabase/supabase-js";
import { useState } from "react";
import { login } from "../api";
import useAppSelector from "@/hooks/useAppSelector";
import { type CustomAuthError } from "../types";

const useLogin = () => {
  const [globalError, setGlobalError] = useState<
    AuthError | CustomAuthError | null
  >(null);
  const authState = useAppSelector((store) => store.auth.authState);

  return {
    globalError,
    send: async (credentials: SignInWithPasswordCredentials) => {
      if (authState === "authenticated") {
        setGlobalError({
          message: "You need to sign out before you can Log in again",
        });
        return;
      }
      const { error } = await login(credentials);
      setGlobalError(error);
    },
  };
};

export default useLogin;
