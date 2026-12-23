import { useQuery } from "@tanstack/react-query";
import type { AllowedTopTen } from "../types";
import type { TopRatedMovies, TopRatedTvShows } from "tmdb-ts";

const useTopTenList = ({ fn, queryKey }: AllowedTopTen) => {
  const { data } = useQuery<TopRatedTvShows | TopRatedMovies>({
    queryKey,
    queryFn: fn,
  });

  console.log(data?.results);
  return { list: data ? data.results.slice(0, 10) : [] };
};

export default useTopTenList;
