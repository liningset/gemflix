import { tmdb } from "@/libs/tmdb";

export const getTrendingMovies = async () => {
  return tmdb.trending.trending("movie", "day");
};

export const getMovieTrailers = async (id: number) => {
  return tmdb.movies.videos(id);
};

export const getMovieImages = async (id: number) => {
  return tmdb.movies.images(id, { language: "en-US" });
};
