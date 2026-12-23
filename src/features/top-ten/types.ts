import type { Movie, TopRatedTvShowResult } from "tmdb-ts";
import type { topTenTypes } from "./constants";

export type AllowedTopTenType = keyof typeof topTenTypes;

export type AllowedTopTen = (typeof topTenTypes)[AllowedTopTenType];

export type TopTenSectionProps<T extends AllowedTopTenType> = { type: T };

export type TopCardProps = {
  data: TopRatedTvShowResult | Movie;
  rankOrder: number;
};

export type TopTenGridProps = { config: AllowedTopTen };
