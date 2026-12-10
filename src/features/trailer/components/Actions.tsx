import CTAButton from "@/components/CTAButton";
import { Play, Info } from "lucide-react";

const Actions = () => {
  return (
    <div className="flex gap-4">
      <CTAButton className="px-6 flex items-center gap-2 text-sm sm:text-base bg-heading text-background-900 hover:bg-paragraph font-semibold">
        <Play /> Play
      </CTAButton>
      <CTAButton className="px-6 flex items-center gap-2 text-sm sm:text-base bg-background-500-op hover:bg-background-500 font-semibold">
        <Info /> More info
      </CTAButton>
    </div>
  );
};

export default Actions;
