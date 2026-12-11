import { useQuery } from "@tanstack/react-query";
import type { CardsListProps } from "../types";
import Card from "./Card";
import ScrollButton from "./ScrollButton";
import useScrollObserver from "../hooks/useScrollObserver";
import CardSkeletonList from "./CardSkeletonList";

const CardsList = ({ fn, queryKey }: CardsListProps) => {
  const { data, isPending } = useQuery({ queryKey, queryFn: fn });
  //Reinitialize the observer when data argument changes
  const { scrollElementRef, enableScroll } = useScrollObserver(data);

  if (isPending)
    return (
      <div className="scrollbar-none ps-page-offset pe-page-offset w-full pbe-16 overflow-x-auto">
        <CardSkeletonList length={8} />
      </div>
    );

  return (
    <div className="w-full relative -mt-16">
      {enableScroll.right && (
        <ScrollButton direction="right" scrollElementRef={scrollElementRef} />
      )}
      <div
        ref={scrollElementRef}
        className="scrollbar-none ps-page-offset pe-page-offset transition-all duration-100 flex gap-4 w-full py-16 overflow-x-auto "
      >
        {data?.results.map((result) => {
          return <Card data={result} key={result.id} />;
        })}
        <CardSkeletonList length={3} />
      </div>

      {enableScroll.left && (
        <ScrollButton direction="left" scrollElementRef={scrollElementRef} />
      )}
    </div>
  );
};

export default CardsList;
