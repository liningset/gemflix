import { useState } from "react";
import type { FormFieldProps } from "../types";
import { cn } from "@/libs/utils";
import { useWatch, type FieldPathValue } from "react-hook-form";
import type { LoginType, SignupType } from "../schemas";

const FormField = ({ registration, type }: FormFieldProps) => {
  const identifier: string = registration.name;
  const [focused, setFocused] = useState(false);

  const value: FieldPathValue<
    LoginType | SignupType,
    typeof registration.name
  > = useWatch({
    name: identifier,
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
            ? "left-0 bottom-full text-xs cursor-default"
            : "left-4 bottom-1/2 text-lg translate-y-1/2 cursor-text",
        )}
        htmlFor={identifier}
      >
        {placeholder}
      </label>
      <input
        {...registration}
        id={identifier}
        className="font-semibold py-3 px-4 w-full rounded-md bg-background-700"
        type={type}
        onBlur={(e) => {
          registration.onBlur(e);
          setFocused(false);
        }}
        onFocusCapture={() => setFocused(true)}
      />
    </div>
  );
};

export default FormField;
