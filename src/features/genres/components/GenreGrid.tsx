import { useQuery } from "@tanstack/react-query";
import type { GenreGridProps, GenresFor } from "../types";
import GenreCell from "./GenreCell";
import useGenreImages from "../hooks/useGenreImages";
import { useState } from "react";
import GenreGridSkeleton from "./GenreGridSkeleton";
import ShowAllButton from "./ShowAllButton";

const GenreGrid = <T extends GenresFor>({ config }: GenreGridProps<T>) => {
  const { data, isPending } = useQuery({
    queryKey: config.queryKey,
    queryFn: config.fn,
  });
  const { genres } = useGenreImages(config, data?.genres);
  const [collapsed, setCollapsed] = useState(true);

  if (isPending && !data) return <GenreGridSkeleton />;

  const displayedGenres = collapsed ? genres.slice(0, 8) : genres;

  return (
    <div className="flex flex-col items-center relative gap-4">
      <div className="grid w-full gap-2 grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {displayedGenres.map((genre) => (
          <GenreCell genre={genre} key={genre.id} />
        ))}
      </div>
      <ShowAllButton collapsed={collapsed} setCollapsed={setCollapsed} />
    </div>
  );
};

export default GenreGrid;
