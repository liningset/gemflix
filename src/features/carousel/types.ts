import type { RefObject } from "react";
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

export type ApiResponseData =
  | PopularMovies
  | UpcomingMovies
  | MoviesPlayingNow
  | TrendingResults<"movie">
  | TopRatedMovies;

export type CardsListProps = {
  fn: () => Promise<ApiResponseData>;
  queryKey: string[];
};

export type CardProps = {
  data: Movie;
};

export type HoveredCardProps = Pick<
  Movie,
  "poster_path" | "title" | "overview"
>;

export type ScrollButtonProps = {
  direction: "left" | "right";
  scrollElementRef: RefObject<HTMLDivElement | null>;
};
