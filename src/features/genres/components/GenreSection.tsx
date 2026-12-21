import { useState } from "react";
import GenreGrid from "./GenreGrid";
import { genreTypes } from "../constants";
import GridSwitch from "./GridSwitch";

const GenreSection = () => {
  const [activeConfig, setActiveConfig] = useState(genreTypes["movies"]);
  return (
    <div className="pb-16 w-page-width flex flex-col gap-4 mx-auto">
      <div className="flex items-center justify-between gap-4 w-full flex-wrap">
        <h3 className="z-40 relative text-2xl font-heading ">
          Discover by Your Favorite Genres
        </h3>
        <GridSwitch
          activeConfig={activeConfig}
          setActiveConfig={setActiveConfig}
        />
      </div>
      <GenreGrid config={activeConfig} />
    </div>
  );
};

export default GenreSection;
