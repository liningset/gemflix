import { constructImgUrl } from "@/libs/utils";
import type { CardProps } from "../types";
import HoveredCard from "./HoveredCard";

const Card = ({ data }: CardProps) => {
  const { poster_path, overview, title } = data;

  return (
    <article className="min-w-fit group flex flex-col relative">
      <div className="rounded-lg overflow-hidden w-[185px] aspect-1/1.5 bg-background-500">
        <img src={constructImgUrl("w185", poster_path)} alt="movie poster" />
      </div>
      <HoveredCard
        overview={overview}
        title={title}
        poster_path={poster_path}
      />
    </article>
  );
};

export default Card;
