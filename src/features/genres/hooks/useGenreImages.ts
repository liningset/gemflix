import { useQuery } from "@tanstack/react-query";
import type { GenreConfig, GenresFor, GenreWithImage } from "../types";
import { useEffect, useMemo, useReducer } from "react";
import type { Genre, MovieDiscoverResult, TvShowDiscoverResult } from "tmdb-ts";
import { getMoviesOfGenre, getTvShowsOfGenre } from "../api";

type Action =
  | { type: "RESET"; mediaType: string }
  | { type: "ASSIGN"; genres: GenreWithImage[] };

type State = {
  mediaType: string;
  genres: GenreWithImage[];
};

const reducer = (state: State, action: Action) => {
  if (action.type === "RESET") {
    return { mediaType: action.mediaType, genres: [] };
  }
  if (action.type === "ASSIGN") {
    return { mediaType: state.mediaType, genres: action.genres };
  }
  return state;
};

const useGenreImages = <T extends GenresFor>(
  config: GenreConfig<T>,
  rawGenres: Genre[] | undefined,
) => {
  const [state, updateState] = useReducer(reducer, {
    mediaType: config.title,
    genres: [],
  });

  const remaining = useMemo(
    () =>
      rawGenres?.filter(
        (g) => !state.genres.some((genre) => genre.id === g.id),
      ) ?? [],
    [rawGenres, state.genres],
  );

  const { data } = useQuery<MovieDiscoverResult | TvShowDiscoverResult>({
    queryKey: ["discoverPerGenre", state.mediaType, remaining[0]?.id],
    queryFn: () => {
      if (remaining.length === 0) throw new Error();
      return state.mediaType === "Movies"
        ? getMoviesOfGenre(remaining[0].id)
        : getTvShowsOfGenre(remaining[0].id);
    },
    enabled: !!remaining.length,
  });

  useEffect(() => {
    updateState({ type: "RESET", mediaType: config.title });
  }, [config.title]);

  useEffect(() => {
    if (state.mediaType !== config.title) return;
    if (remaining.length === 0) return;
    if (!data?.results) return;

    const loopThenUpdateState = () => {
      const genresSync = [...state.genres];
      remaining.forEach((genre) => {
        const appropriateResource = data.results.find((result) => {
          const containsGenre = result.genre_ids.includes(genre.id);
          const isFresh = genresSync.every(
            (g) => g.image !== result?.backdrop_path,
          );
          return containsGenre && isFresh;
        });

        if (appropriateResource) {
          genresSync.push({
            ...genre,
            image: appropriateResource.backdrop_path,
          });
        }
      });
      if (genresSync.length !== state.genres.length)
        updateState({ type: "ASSIGN", genres: genresSync });
    };

    loopThenUpdateState();
  }, [data, state.genres, remaining, config.title, state.mediaType]);

  return { genres: state.genres };
};

export default useGenreImages;
