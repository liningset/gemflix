import { useQuery } from "@tanstack/react-query";
import type { CardsListProps } from "../types";
import Card from "./Card";
import ScrollButton from "./ScrollButton";
import useScrollObserver from "../hooks/useScrollObserver";

const CardsList = ({ fn, queryKey }: CardsListProps) => {
  const { data } = useQuery({ queryKey, queryFn: fn });
  //Reinitialize the observer when data argument changes
  const { scrollElementRef, enableScroll } = useScrollObserver(data);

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
      </div>

      {enableScroll.left && (
        <ScrollButton direction="left" scrollElementRef={scrollElementRef} />
      )}
    </div>
  );
};

export default CardsList;
