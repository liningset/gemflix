import { useInfiniteQuery } from "@tanstack/react-query";
import { useCallback } from "react";

const usePaginationObserver = (
  fetchNextPage: ReturnType<typeof useInfiniteQuery>["fetchNextPage"],
  isFetchingNextPage: boolean,
) => {
  const observerRef = useCallback(
    (node: HTMLDivElement | null) => {
      if (!node) return;

      const observer = new IntersectionObserver(
        (entries) =>
          entries.forEach((entry) => {
            console.log(entry.isIntersecting);
            if (entry.isIntersecting && !isFetchingNextPage) fetchNextPage();
          }),
        { threshold: 0.75 },
      );

      observer.observe(node);

      return () => observer.disconnect();
    },
    [fetchNextPage],
  );

  return observerRef;
};
export default usePaginationObserver;
