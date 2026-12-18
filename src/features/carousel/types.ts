import type { QueryKey } from "@tanstack/react-query";
import type { RefObject } from "react";
import type {
  Movie,
  MovieWithMediaType,
  PopularMovies,
  TV,
  TVWithMediaType,
  UpcomingMovies,
} from "tmdb-ts";
import type { getTrending } from "./api";

export type CarouselProps = {
  type: "popular" | "upcoming" | "trending";
};

export type ApiResponseData =
  | PopularMovies
  | UpcomingMovies
  | Awaited<ReturnType<typeof getTrending>>;

export type Fn = (page: number) => Promise<ApiResponseData>;
export type CardsListProps = { fn: Fn; queryKey: QueryKey };

export type CardProps = {
  data: Movie | MovieWithMediaType | TVWithMediaType;
};

export type HoveredMovieProps = Pick<
  Movie,
  "poster_path" | "overview" | "title"
>;
export type HoveredTvShowProps = Pick<TV, "poster_path" | "overview" | "name">;

export type ScrollButtonProps = {
  direction: "left" | "right";
  scrollElementRef: RefObject<HTMLDivElement | null>;
};

export type LoadingNewCardsProps = {
  observerRef: (node: HTMLDivElement | null) => (() => void) | undefined;
};
