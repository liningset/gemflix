import type { FieldPath, UseFormRegisterReturn } from "react-hook-form";
import type { LoginType, SignupType } from "./schemas";

export type FormFieldProps = {
  registration: UseFormRegisterReturn<FieldPath<LoginType | SignupType>>;
  type: string;
};
