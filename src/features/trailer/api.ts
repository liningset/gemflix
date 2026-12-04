import { tmdb } from "@/libs/tmdb";

export const getTrendingMovies = async () => {
  return tmdb.trending.trending("movie", "week");
};

export const getMovieTrailers = async (id: number) => {
  return tmdb.movies.videos(id);
};
