import { getPopularMovies, getUpcomingMovies, getTrending } from "./api";

export const movieListTypes = {
  popular: {
    title: "Popular",
    fn: getPopularMovies,
    queryKey: ["movies", "popular"],
  },
  upcoming: {
    title: "Upcoming In Theatres",
    fn: getUpcomingMovies,
    queryKey: ["movies", "upcoming"],
  },
  trending: {
    title: "Trending This Week",
    fn: getTrending,
    queryKey: ["mixed", "trending"],
  },
};
