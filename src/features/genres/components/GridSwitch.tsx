import { genreTypes } from "../constants";
import type { GenresFor, GridSwitchProps } from "../types";
import { cn } from "@/libs/utils";

type GenreTypesObjectEntries = [GenresFor, (typeof genreTypes)[GenresFor]][];

const GridSwitch = <T extends GenresFor>({
  activeConfig,
  setActiveConfig,
}: GridSwitchProps<T>) => {
  return (
    <div className="flex">
      {(Object.entries(genreTypes) as GenreTypesObjectEntries).map(
        ([key, value]) => {
          const isActive = activeConfig.title === value.title;
          return (
            <button
              className={cn(
                "text-heading w-24 font-semibold font-heading duration-200 h-10",
                key === "movies" &&
                  (isActive ? "bg-movie-accent" : "hover:bg-movie-accent-op"),
                key === "tvShows" &&
                  (isActive ? "bg-tv-accent" : "hover:bg-tv-accent-op"),
              )}
              onClick={() => setActiveConfig(genreTypes[key])}
              key={key}
            >
              {value.title}
            </button>
          );
        },
      )}
    </div>
  );
};

export default GridSwitch;
