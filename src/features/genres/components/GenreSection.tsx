import { useState } from "react";
import GenreGrid from "./GenreGrid";
import { genreTypes } from "../constants";
import type { GenresFor } from "../types";
import { cn } from "@/libs/utils";

type GenreTypesObjectEntries = [GenresFor, (typeof genreTypes)[GenresFor]][];

const GenreSection = () => {
  const [activeConfig, setActiveConfig] = useState(genreTypes["movies"]);
  return (
    <div className="pb-16 w-page-width flex flex-col gap-4 mx-auto">
      <div className="flex items-center justify-between w-full">
        <h3 className="z-40 relative text-2xl font-heading ">
          Discover by Your Favorite Genres
        </h3>
        <div className="flex">
          {(Object.entries(genreTypes) as GenreTypesObjectEntries).map(
            ([key, value]) => {
              const isActive = activeConfig.title === value.title;
              return (
                <button
                  className={cn(
                    "text-heading w-24 font-semibold font-heading duration-200 h-10",
                    key === "movies" &&
                      (isActive
                        ? "bg-movie-accent"
                        : "hover:bg-movie-accent-op"),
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
      </div>
      <GenreGrid config={activeConfig} />
    </div>
  );
};

export default GenreSection;
