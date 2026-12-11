import type { QueryKey } from "@tanstack/react-query";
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

export type Fn = (page: number) => Promise<ApiResponseData>;
// export type QueryKey = string[];

export type CardsListProps = { fn: Fn; queryKey: QueryKey };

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

export type LoadingNewCardsProps = {
  observerRef: (node: HTMLDivElement | null) => (() => void) | undefined;
};
