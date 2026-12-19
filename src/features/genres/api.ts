import { tmdb } from "@/libs/tmdb";

export const getMovieGenres = () => {
  return tmdb.genres.movies();
};

export const getTvGenres = () => {
  return tmdb.genres.tvShows();
};
