import { constructImgUrl } from "@/libs/utils";
import type { CardProps } from "../types";
import HoveredMovie from "./HoveredMovie";
import HoveredTvShow from "./HoveredTvShow";

const Card = ({ data }: CardProps) => {
  const { poster_path, overview } = data;

  return (
    <article className="min-w-fit group flex flex-col relative">
      <div className="rounded-lg overflow-hidden w-card-poster aspect-1/1.5 bg-background-500">
        <img
          className="w-full h-full object-cover"
          src={constructImgUrl("w185", poster_path)}
          alt="poster"
        />
      </div>
      {"media_type" in data && data.media_type === "tv" ? (
        <HoveredTvShow
          overview={overview}
          name={data.name}
          poster_path={poster_path}
        />
      ) : (
        <HoveredMovie
          overview={overview}
          title={data.title}
          poster_path={poster_path}
        />
      )}
    </article>
  );
};

export default Card;
