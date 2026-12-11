import { useEffect, useRef, useState } from "react";
import type { ApiResponseData } from "../types";
import type { InfiniteData } from "@tanstack/react-query";

const useScrollObserver = (
  data: InfiniteData<ApiResponseData, unknown> | undefined,
) => {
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

  return { scrollElementRef, enableScroll };
};

export default useScrollObserver;
