import { useInfiniteQuery } from "@tanstack/react-query";
import { useCallback, useEffect, useRef } from "react";

const usePaginationObserver = (
  fetchNextPage: ReturnType<typeof useInfiniteQuery>["fetchNextPage"],
  isFetchingNextPage: boolean,
) => {
  const isFetchingRef = useRef(false);
  const observerRef = useCallback(
    (node: HTMLDivElement | null) => {
      if (!node) return;

      const observer = new IntersectionObserver(
        (entries) =>
          entries.forEach((entry) => {
            if (entry.isIntersecting && !isFetchingRef.current) {
              isFetchingRef.current = true;
              fetchNextPage();
            }
          }),
        { threshold: 0.75 },
      );

      observer.observe(node);

      return () => observer.disconnect();
    },
    [fetchNextPage],
  );

  useEffect(() => {
    if (!isFetchingNextPage) {
      isFetchingRef.current = false;
    }
  }, [isFetchingNextPage]);

  return observerRef;
};
export default usePaginationObserver;
