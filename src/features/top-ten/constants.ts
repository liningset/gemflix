import { getTopRatedMovies, getTopRatedTvShows } from "./api";

export const topTenTypes = {
  movies: {
    title: "Our Top 10 List of Movies",
    queryKey: ["movies", "topRated"],
    fn: getTopRatedMovies,
  },
  tvShows: {
    title: "Our Top 10 List of TV Shows",
    queryKey: ["tv", "topRated"],
    fn: getTopRatedTvShows,
  },
};
