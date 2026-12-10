import { cn } from "@/libs/utils";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { ScrollButtonProps } from "../types";

const ScrollButton = ({ direction, scrollElementRef }: ScrollButtonProps) => {
  return (
    <div
      onClick={() => {
        scrollElementRef.current?.scrollBy({
          left: direction === "right" ? 300 : -400,
          top: 0,
          behavior: "smooth",
        });
      }}
      className={cn(
        `absolute top-0 flex items-center justify-center h-full w-25 z-20 from-background-900 to-transparent`,
        direction === "right" && "right-0 -bg-linear-90",
        direction === "left" && "left-0 bg-linear-90",
      )}
      data-scrolls-to={direction}
    >
      {direction === "right" ? <ChevronRight /> : <ChevronLeft />}
    </div>
  );
};

export default ScrollButton;
