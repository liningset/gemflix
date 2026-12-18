import type { TrailerFallbackProps } from "../types";

const TrailerFallback = ({ backdrop_path }: TrailerFallbackProps) => {
  return (
    <img
      src={`https://image.tmdb.org/t/p/w1280/${backdrop_path}`}
      className="absolute object-cover h-full w-full"
    />
  );
};

export default TrailerFallback;
