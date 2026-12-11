import {
  useInfiniteQuery,
  type QueryKey,
  infiniteQueryOptions,
} from "@tanstack/react-query";
import type { Fn } from "../types";

const useMovies = (fn: Fn, queryKey: QueryKey) => {
  return useInfiniteQuery(
    infiniteQueryOptions({
      queryKey,
      queryFn: ({ pageParam }) => fn(pageParam),
      initialPageParam: 1,
      getNextPageParam: (prevPage) =>
        prevPage.page < prevPage.total_pages ? prevPage.page + 1 : undefined,
    }),
  );
};

export default useMovies;
