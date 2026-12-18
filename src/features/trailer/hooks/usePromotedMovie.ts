import { useQuery } from "@tanstack/react-query";
import { getMovieImages, getMovieTrailers, getTrendingMovies } from "../api";
import { useEffect, useState } from "react";
import type { Movie } from "tmdb-ts";

const usePromotedMovie = () => {
  const [movie, setMovie] = useState<Movie | null>(null);

  const movies = useQuery({
    queryKey: ["movies", "trending"],
    queryFn: getTrendingMovies,
  });

  const trailers = useQuery({
    queryKey: ["movies", movie?.id, "trailers"],
    queryFn: () => getMovieTrailers(movie?.id as number),
    enabled: !!movie?.id,
  });

  const images = useQuery({
    queryKey: ["movies", movie?.id, "images"],
    queryFn: () => getMovieImages(movie?.id as number),
    enabled: !!movie?.id,
  });

  let backdrop = images.data?.backdrops[0];
  if (!backdrop) backdrop = images.data?.posters[0];
  const logo = images.data?.logos[0];

  let trailer = trailers.data?.results?.find((vid) => vid.type === "Trailer");
  if (!trailer)
    trailer = trailers.data?.results?.find((vid) => vid.type === "Teaser");

  useEffect(() => {
    if (!movies.data || movies.data?.results.length === 0) return;
    if (movie) return;

    const pickRandomTrendingMovie = () => {
      const randomIndex = Math.floor(
        Math.random() * movies.data.results.length,
      );
      setMovie(movies.data.results[randomIndex]);
    };
    pickRandomTrendingMovie();
  }, [movies.data, movie]);

  return { movie, trailer, backdrop, logo };
};

export default usePromotedMovie;
