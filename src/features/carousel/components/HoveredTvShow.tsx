import { cn, constructImgUrl } from "@/libs/utils";
import { ArrowRight } from "lucide-react";
import type { HoveredTvShowProps } from "../types";

const HoveredTvShow = ({ poster_path, name, overview }: HoveredTvShowProps) => {
  return (
    <div
      className={cn(
        "absolute left-1/2 top-0 z-10 hover:z-40 -translate-x-1/2",
        `shadow-card shadow-black-op origin-top rounded-lg overflow-hidden ease-in-out transition-all duration-100 flex-col gap-2 bg-heading text-background-900 w-[calc(var(--container-card-poster)*1.25)] scale-110`,
        "opacity-0 scale-75",
        "group-hover:flex group-hover:opacity-100 group-hover:scale-100 group-hover:-top-2",
      )}
    >
      <div className="h-50">
        <img
          className="w-full h-full object-cover object-top-left"
          src={constructImgUrl("w342", poster_path)}
          alt="movie poster"
        />
      </div>
      <div className="px-2 py-4 flex flex-col items-start gap-2">
        <h5 className="font-semibold text-sm line-clamp-1" title={name}>
          {name}
        </h5>
        <p className="text-xs font-medium line-clamp-3 w-full" title={overview}>
          {overview}
        </p>
        <button className="flex gap-0 hover:gap-1 transition-all duration-100 items-center text-sm font-heading">
          See More <ArrowRight size="16" />
        </button>
      </div>
    </div>
  );
};

export default HoveredTvShow;
