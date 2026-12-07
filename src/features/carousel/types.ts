import type {
  Movie,
  MoviesPlayingNow,
  PopularMovies,
  TopRatedMovies,
  TrendingResults,
  UpcomingMovies,
} from "tmdb-ts";

export type CarouselProps = {
  type: "popular" | "upcoming" | "nowPlaying" | "trending" | "topRated";
};

export type CardsListProps = {
  fn: () => Promise<
    | PopularMovies
    | UpcomingMovies
    | MoviesPlayingNow
    | TrendingResults<"movie">
    | TopRatedMovies
  >;
  queryKey: string[];
};

export type CardProps = {
  data: Movie;
};
