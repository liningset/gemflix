import { movieListTypes } from "../constants";
import type { CarouselProps } from "../types";
import CardsList from "./CardsList";

const Carousel = ({ type }: CarouselProps) => {
  const current = movieListTypes[type];
  return (
    <div className="ms-page-offset mx-auto">
      <h3 className="text-2xl font-heading mbe-4">{current.title}</h3>
      <CardsList fn={current.fn} queryKey={current.queryKey} />
    </div>
  );
};

export default Carousel;
