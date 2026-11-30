import { useState } from "react";
import type { FieldProps } from "../types";
import { cn } from "@/libs/utils";
import {
  useFormContext,
  useFormState,
  useWatch,
  type FieldPath,
} from "react-hook-form";
import type { LoginType, SignupType } from "../schemas";
import ErrorSpan from "./ErrorSpan";

const Field = ({ registration, type }: FieldProps) => {
  //subscribing to form state updates
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { errors } = useFormState();

  const identifier: string = registration.name;
  const [focused, setFocused] = useState(false);

  const { getFieldState } = useFormContext();
  const { invalid, error } = getFieldState(identifier);

  //subscribing to form value updates
  const value = useWatch<LoginType | SignupType>({
    name: identifier as FieldPath<LoginType | SignupType>,
  });
  const placeholder = identifier
    .replace(/^./, (v) => v.toUpperCase())
    .split("-")
    .join(" ");

  return (
    <div className="w-full relative">
      <label
        className={cn(
          "absolute transition-all duration-300 font-semibold",
          focused || value !== ""
            ? "left-0 -top-4 text-xs cursor-default"
            : "left-4 top-6 text-lg -translate-y-1/2 cursor-text",
        )}
        htmlFor={identifier}
      >
        {placeholder}
      </label>
      <input
        {...registration}
        id={identifier}
        className={cn(
          "font-semibold h-12 px-4 w-full rounded-md border-2 border-transparent bg-background-700",
          invalid && error?.message && "border-accent-red-500",
        )}
        type={type}
        onBlur={(e) => {
          registration.onBlur(e);
          setFocused(false);
        }}
        onFocusCapture={() => setFocused(true)}
      />
      <ErrorSpan condition={Boolean(invalid && error?.message)}>
        {error?.message ?? ""}
      </ErrorSpan>
    </div>
  );
};

export default Field;
