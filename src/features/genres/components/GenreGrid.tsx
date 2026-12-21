import { useQuery } from "@tanstack/react-query";
import type { GenreGridProps, GenresFor } from "../types";
import GenreCell from "./GenreCell";
import useGenreImages from "../hooks/useGenreImages";

const GenreGrid = <T extends GenresFor>({ config }: GenreGridProps<T>) => {
  const { data } = useQuery({ queryKey: config.queryKey, queryFn: config.fn });
  const { genres } = useGenreImages(config, data?.genres);

  return (
    <div className="grid gap-2 grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
      {genres.slice(0, 8).map((genre) => (
        <GenreCell genre={genre} key={genre.id} />
      ))}
    </div>
  );
};

export default GenreGrid;
