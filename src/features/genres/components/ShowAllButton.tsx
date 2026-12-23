import { ChevronDown, ChevronUp } from "lucide-react";
import type { ShowAllButtonProps } from "../types";

const ShowAllButton = ({ collapsed, setCollapsed }: ShowAllButtonProps) => {
  return (
    <button
      className="font-heading flex items-center justify-center bottom-0 w-full"
      onClick={() => setCollapsed((prev) => !prev)}
    >
      {collapsed ? (
        <>
          Show all <ChevronDown />
        </>
      ) : (
        <>
          Show less <ChevronUp />
        </>
      )}
    </button>
  );
};

export default ShowAllButton;
