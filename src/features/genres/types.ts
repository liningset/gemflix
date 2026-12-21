import type { Genre } from "tmdb-ts";
import type { genreTypes } from "./constants";

export type GenresFor = keyof typeof genreTypes;

export type GenreConfig<T extends GenresFor> = (typeof genreTypes)[T];

export type GenreGridProps<T extends GenresFor> = {
  config: GenreConfig<T>;
};

export type GenreCellProps = { genre: Genre & { image: string } };

export type GridSwitchProps<T extends GenresFor> = {
  activeConfig: GenreConfig<T>;
  setActiveConfig: React.Dispatch<React.SetStateAction<GenreConfig<T>>>;
};

export type GenreWithImage = Genre & { image: string };
