import { supabase } from "@/libs/supabase";
import type {
  SignInWithPasswordCredentials,
  SignUpWithPasswordCredentials,
} from "@supabase/supabase-js";

export const signup = (credentials: SignUpWithPasswordCredentials) => {
  return supabase.auth.signUp(credentials);
};

export const login = (credentials: SignInWithPasswordCredentials) => {
  return supabase.auth.signInWithPassword(credentials);
};
