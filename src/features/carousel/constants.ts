import {
  getNowPlayingMovies,
  getPopularMovies,
  getTopRatedMovies,
  getUpcomingMovies,
  getTrendingMovies,
} from "./api";

export const movieListTypes = {
  popular: {
    title: "Popular",
    fn: getPopularMovies,
    queryKey: ["movies", "popular"],
  },
  upcoming: {
    title: "Upcoming",
    fn: getUpcomingMovies,
    queryKey: ["movies", "upcoming"],
  },
  nowPlaying: {
    title: "Now Playing",
    fn: getNowPlayingMovies,
    queryKey: ["movies", "nowPlaying"],
  },
  trending: {
    title: "Trending",
    fn: getTrendingMovies,
    queryKey: ["movies", "trending"],
  },
  topRated: {
    title: "Top Rated",
    fn: getTopRatedMovies,
    queryKey: ["movies", "topRated"],
  },
};
