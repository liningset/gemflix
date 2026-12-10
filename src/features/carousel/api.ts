import { tmdb } from "@/libs/tmdb";

export const getNowPlayingMovies = async () => {
  return await tmdb.movies.nowPlaying();
};

export const getTopRatedMovies = async () => {
  return await tmdb.movies.topRated();
};

export const getPopularMovies = async () => {
  return await tmdb.movies.popular();
};

export const getUpcomingMovies = async () => {
  return await tmdb.movies.upcoming();
};

export const getTrendingMovies = async () => {
  return tmdb.trending.trending("movie", "week");
};
