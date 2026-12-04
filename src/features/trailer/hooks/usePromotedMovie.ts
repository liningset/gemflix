import { useQuery } from "@tanstack/react-query";
import { getMovieTrailers, getTrendingMovies } from "../api";

const usePromotedMovie = () => {
  const movies = useQuery({
    queryKey: ["movies", "trending"],
    queryFn: getTrendingMovies,
  });

  const movie = movies.data?.results[0];

  const trailers = useQuery({
    queryKey: ["movies", "trailers"],
    queryFn: () => getMovieTrailers(movie?.id ?? 0),
    enabled: !!movie,
  });

  const trailer = trailers.data?.results?.find((vid) => vid.type === "Trailer");

  return { movie, trailer };
};

export default usePromotedMovie;
