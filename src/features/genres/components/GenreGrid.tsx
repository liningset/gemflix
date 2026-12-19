import { useQuery } from "@tanstack/react-query";
import type { GenreGridProps, GenresFor } from "../types";
import GenreCell from "./GenreCell";

const GenreGrid = <T extends GenresFor>({ config }: GenreGridProps<T>) => {
  const { data } = useQuery({ queryKey: config.queryKey, queryFn: config.fn });

  console.log(data?.genres);

  return (
    <div className="grid gap-2 grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
      {data?.genres.slice(0, 12).map((genre) => (
        <GenreCell genre={genre} key={genre.id} />
      ))}
    </div>
  );
};

export default GenreGrid;
