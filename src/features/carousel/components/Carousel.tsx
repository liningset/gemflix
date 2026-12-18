import { movieListTypes } from "../constants";
import type { CarouselProps } from "../types";
import CardsList from "./CardsList";

const Carousel = ({ type }: CarouselProps) => {
  const current = movieListTypes[type];

  return (
    <div
      className="-mt-16"
      onScroll={(e) => (e.currentTarget.style.marginInlineStart = "0")}
    >
      <h3 className="ms-page-offset z-40 relative text-2xl font-heading mbe-4">
        {current.title}
      </h3>
      <CardsList fn={current.fn} queryKey={current.queryKey} />
    </div>
  );
};

export default Carousel;
