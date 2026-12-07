import { useQuery } from "@tanstack/react-query";
import { getMovieImages } from "../api";
import type { TrailerFallbackProps } from "../types";

const TrailerFallback = ({ id }: TrailerFallbackProps) => {
  const { data } = useQuery({
    queryKey: ["movies", id, "images"],
    queryFn: () => getMovieImages(id as number),
    enabled: !!id,
  });

  const backdrop = data?.backdrops[0].file_path;

  return (
    <img
      src={`https://image.tmdb.org/t/p/w1280/${backdrop}`}
      className="absolute object-cover h-full w-full"
    />
  );
};

export default TrailerFallback;
