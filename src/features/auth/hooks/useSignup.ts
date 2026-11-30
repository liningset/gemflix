import {
  type AuthError,
  type SignUpWithPasswordCredentials,
} from "@supabase/supabase-js";
import { useState } from "react";
import { signup } from "../api";
import useAppSelector from "@/hooks/useAppSelector";
import { type CustomAuthError } from "../types";

const useSignup = () => {
  const [globalError, setGlobalError] = useState<
    AuthError | CustomAuthError | null
  >(null);
  const authState = useAppSelector((store) => store.auth.authState);

  return {
    globalError,
    send: async (credentials: SignUpWithPasswordCredentials) => {
      if (authState === "authenticated") {
        setGlobalError({
          message: "You need to sign out before you can create a new account",
        });
        return;
      }
      const { error } = await signup(credentials);
      setGlobalError(error);
    },
  };
};

export default useSignup;
