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
    queryKey: ["movies", "popular", "paginated"],
  },
  upcoming: {
    title: "Upcoming In Theatres",
    fn: getUpcomingMovies,
    queryKey: ["movies", "upcoming", "paginated"],
  },
  nowPlaying: {
    title: "Now Playing",
    fn: getNowPlayingMovies,
    queryKey: ["movies", "nowPlaying", "paginated"],
  },
  trending: {
    title: "Trending This Week",
    fn: getTrendingMovies,
    queryKey: ["movies", "trending", "paginated"],
  },
  topRated: {
    title: "Top Rated",
    fn: getTopRatedMovies,
    queryKey: ["movies", "topRated", "paginated"],
  },
};
