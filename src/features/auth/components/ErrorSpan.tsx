import { cn } from "@/libs/utils";
import type React from "react";

type ErrorSpanProps = {
  children: React.JSX.Element | string;
  condition: boolean;
  id: string;
};

const ErrorSpan = ({ children, condition, id }: ErrorSpanProps) => {
  return (
    <span
      id={id}
      role="status"
      className={cn(
        "block -translate-x-full opacity-0 transition-[translate,opacity] pointer-events-none duration-300 text-accent-red-500 font-semibold text-xs italic",
        condition && "translate-x-0 opacity-100",
      )}
    >
      {children}
    </span>
  );
};

export default ErrorSpan;
