import { tmdb } from "@/libs/tmdb";
import type { PersonWithMediaType, TrendingResults } from "tmdb-ts";

export const getTrending = async (page = 1) => {
  const data = await tmdb.trending.trending("all", "week", { page });

  const isNotPerson = (
    result: TrendingResults<"all">["results"][number],
  ): result is Exclude<
    TrendingResults<"all">["results"][number],
    PersonWithMediaType
  > => result.media_type !== "person";

  return {
    ...data,
    results: data.results.filter(isNotPerson),
  };
};

export const getPopularMovies = async (page = 1) => {
  return await tmdb.movies.popular({ page });
};

export const getUpcomingMovies = async (page = 1) => {
  return await tmdb.movies.upcoming({ page });
};

export const getPopularShows = async (page = 1) => {
  return tmdb.tvShows.popular({ page });
};

export const getAiringTodayShows = async (page = 1) => {
  return tmdb.tvShows.airingToday({ page });
};
