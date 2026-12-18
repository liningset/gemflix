import { Volume2, VolumeX } from "lucide-react";
import Actions from "./Actions";
import type { InfoProps } from "../types";

const Info = ({
  logo_path,
  title,
  overview,
  toggleMute,
  muted,
  started,
}: InfoProps) => {
  return (
    <div className="w-page-width z-10 flex flex-col-reverse sm:flex-row items-center justify-between">
      <div className="flex flex-col gap-4 max-w-110">
        <h1 className="font-heading text-4xl line-clamp-2 font-bold">
          {!logo_path ? (
            title
          ) : (
            <img
              src={`https://image.tmdb.org/t/p/w500/${logo_path}`}
              className="object-cover w-full sm:w-9/12"
            />
          )}
        </h1>
        <p className="text-paragraph line-clamp-4 text-sm">{overview}</p>
        <Actions />
      </div>
      {started && (
        <button
          onClick={toggleMute}
          className="w-10 self-end sm:self-center grid place-content-center aspect-square rounded-full bg-background-500-op hover:bg-background-500"
        >
          {muted ? (
            <VolumeX strokeWidth="1.25" />
          ) : (
            <Volume2 strokeWidth="1.25" />
          )}
        </button>
      )}
    </div>
  );
};

export default Info;
