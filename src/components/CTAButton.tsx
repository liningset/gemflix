import { cn } from "@/libs/utils";

type ButtonProps = React.ComponentProps<"button">;

const CTAButton = ({ children, className, ...props }: ButtonProps) => {
  return (
    <button
      className={cn(
        "py-2 px-4 rounded-md bg-gray-400 text-white font-medium transition-colors duration-300",
        className && className,
      )}
      {...props}
    >
      {children}
    </button>
  );
};

export default CTAButton;
