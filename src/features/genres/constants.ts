import { getMovieGenres, getTvGenres } from "./api";

export const genreTypes = {
  movies: {
    title: "Movies",
    fn: getMovieGenres,
    queryKey: ["movies", "genres"],
  },
  tvShows: {
    title: "TV Shows",
    fn: getTvGenres,
    queryKey: ["tv", "genres"],
  },
};
