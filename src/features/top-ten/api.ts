import { tmdb } from "@/libs/tmdb";

export const getTopRatedMovies = () => {
  return tmdb.movies.topRated();
};

export const getTopRatedTvShows = () => {
  return tmdb.tvShows.topRated();
};
