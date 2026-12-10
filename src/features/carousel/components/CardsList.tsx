import { useQuery } from "@tanstack/react-query";
import type { CardsListProps } from "../types";
import Card from "./Card";
import { useEffect, useRef, useState } from "react";
import ScrollButton from "./ScrollButton";

const CardsList = ({ fn, queryKey }: CardsListProps) => {
  const { data } = useQuery({ queryKey, queryFn: fn });
  const scrollElementRef = useRef<HTMLDivElement>(null);
  const [enableScroll, setEnableScroll] = useState({
    left: false,
    right: false,
  });

  useEffect(() => {
    if (!data) return;

    const scrollElement = scrollElementRef.current;

    const callback = (entries: IntersectionObserverEntry[]) =>
      entries.forEach((entry) => {
        const target = entry.target as HTMLElement;
        if (target.dataset?.enablesDir === undefined) return;

        const dir = target.dataset.enablesDir;
        if (dir !== "right" && dir !== "left") return;
        setEnableScroll((prev) => ({
          ...prev,
          [dir]: entry.intersectionRatio < 1,
        }));
      });

    const firstCard = scrollElement?.firstElementChild as
      | HTMLElement
      | undefined;
    const lastCard = scrollElement?.lastElementChild as HTMLElement | undefined;

    if (!firstCard || !lastCard) return;

    firstCard.dataset.enablesDir = "left";
    lastCard.dataset.enablesDir = "right";

    const observer = new IntersectionObserver(callback, {
      root: scrollElement,
      threshold: 1,
    });

    observer.observe(firstCard);
    observer.observe(lastCard);

    return () => observer.disconnect();
  }, [data]);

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
