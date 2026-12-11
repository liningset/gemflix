import LoadingSpinner from "@/components/LoadingSpinner";
import CardSkeletonList from "./CardSkeletonList";
import type { LoadingNewCardsProps } from "../types";

const LoadingNewCards = ({ observerRef }: LoadingNewCardsProps) => {
  return (
    <div className="flex items-center gap-4" ref={observerRef}>
      <CardSkeletonList length={2} />
      <LoadingSpinner className="scale-150" />
    </div>
  );
};

export default LoadingNewCards;
