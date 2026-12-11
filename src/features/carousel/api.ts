import { tmdb } from "@/libs/tmdb";

export const getNowPlayingMovies = async (page = 1) => {
  return await tmdb.movies.nowPlaying({ page });
};

export const getTopRatedMovies = async (page = 1) => {
  return await tmdb.movies.topRated({ page });
};

export const getPopularMovies = async (page = 1) => {
  return await tmdb.movies.popular({ page });
};

export const getUpcomingMovies = async (page = 1) => {
  return await tmdb.movies.upcoming({ page });
};

export const getTrendingMovies = async (page = 1) => {
  return tmdb.trending.trending("movie", "week", { page });
};
