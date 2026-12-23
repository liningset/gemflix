import { constructImgUrl } from "@/libs/utils";
import type { TopCardProps } from "../types";

const TopCard = ({ data, rankOrder }: TopCardProps) => {
  return (
    <div className="relative">
      <img
        className="w-full"
        src={constructImgUrl("w300", data.poster_path)}
        alt="top"
      />
      <span className="absolute text-6xl font-bold left-0 bottom-0 font-heading ">
        #{rankOrder}
      </span>
    </div>
  );
};

export default TopCard;
