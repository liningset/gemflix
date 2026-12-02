import type { FieldPath, UseFormRegisterReturn } from "react-hook-form";
import type { LoginType, SignupType } from "./schemas";

export type FieldProps = {
  registration: UseFormRegisterReturn<FieldPath<LoginType | SignupType>>;
  type: string;
};

export type CustomAuthError = { message: string };

export type AuthState = "loading" | "authenticated" | "unauthenticated";
