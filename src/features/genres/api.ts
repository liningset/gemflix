import { tmdb } from "@/libs/tmdb";

export const getMovieGenres = () => {
  return tmdb.genres.movies();
};

export const getTvGenres = () => {
  return tmdb.genres.tvShows();
};

export const getMoviesOfGenre = (genreId: number) => {
  return tmdb.discover.movie({ with_genres: genreId.toString() });
};

export const getTvShowsOfGenre = (genreId: number) => {
  return tmdb.discover.tvShow({ with_genres: genreId.toString() });
};
