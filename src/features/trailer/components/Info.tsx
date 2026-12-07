import Actions from "./Actions";
import type { InfoProps } from "../types";

const Info = ({ title, overview, toggleMute, muted, started }: InfoProps) => {
  return (
    <div className="w-page-width z-10 flex items-center justify-between">
      <div className="flex flex-col gap-4 max-w-110">
        <h1 className="font-heading text-4xl line-clamp-2 font-bold">
          {title}
        </h1>
        <p className="text-paragraph line-clamp-4 text-sm">{overview}</p>
        <Actions />
      </div>
      {started && (
        <button
          onClick={toggleMute}
          className="w-10 aspect-square rounded-full bg-background-500-op hover:bg-background-500"
        >
          {muted ? "X" : "O"}
        </button>
      )}
    </div>
  );
};

export default Info;
