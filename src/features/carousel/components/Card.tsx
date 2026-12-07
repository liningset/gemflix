import { constructImgUrl } from "@/libs/utils";
import type { CardProps } from "../types";

const Card = ({ data }: CardProps) => {
  const { poster_path, overview, title } = data;

  return (
    <article className="min-w-fit group flex flex-col relative">
      <div className="rounded-lg overflow-hidden">
        <img src={constructImgUrl("w185", poster_path)} alt="movie poster" />
      </div>
      <div className="absolute z-10 top-0 left-1/2 -translate-x-1/2 transform-[scale(70%)] opacity-0 origin-top rounded-lg overflow-hidden group-hover:flex group-hover:opacity-100 group-hover:transform-[scale(1)] ease-in-out transition-discrete transition-all duration-100 flex-col gap-2 bg-heading text-background-900 w-[calc(185px*1.5)]">
        <div className="h-75">
          <img
            className="w-full h-full object-cover object-top-left"
            src={constructImgUrl("w342", poster_path)}
            alt="movie poster"
          />
        </div>
        <div className="px-2 py-4 flex flex-col gap-2">
          <h5 className="font-semibold text-sm line-clamp-1">{title}</h5>
          <p className="text-xs font-medium line-clamp-3 w-full">{overview}</p>
          <button>More...</button>
        </div>
      </div>
    </article>
  );
};

export default Card;
