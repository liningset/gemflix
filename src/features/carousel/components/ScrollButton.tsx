import { cn } from "@/libs/utils";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { ScrollButtonProps } from "../types";

const ScrollButton = ({ direction, scrollElementRef }: ScrollButtonProps) => {
  return (
    <div
      onClick={() => {
        scrollElementRef.current?.scrollBy({
          left: direction === "right" ? 400 : -400,
          top: 0,
          behavior: "smooth",
        });
      }}
      className={cn(
        `absolute top-0 cursor-pointer flex items-center justify-center h-[calc(185px*1.5)] mt-16 w-15 md:w-20 z-20 transition-all duration-300 from-background-900 hover:via-background-900-op to-transparent`,
        direction === "right" && "right-0 -bg-linear-90",
        direction === "left" && "left-0 bg-linear-90",
      )}
    >
      {direction === "right" ? <ChevronRight /> : <ChevronLeft />}
    </div>
  );
};

export default ScrollButton;
