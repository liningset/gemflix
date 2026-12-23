import { constructImgUrl } from "@/libs/utils";
import type { GenreCellProps } from "../types";

const GenreCell = ({ genre }: GenreCellProps) => {
  return (
    <div className="flex cursor-pointer relative items-center w-full h-full group text-sm sm:text-base overflow-hidden justify-center text-center duration-200 bg-background-700 rounded-md aspect-video">
      <img
        className=" w-full h-full group-hover:w-[110%] group-hover:h-[110%] duration-200 object-cover"
        src={constructImgUrl("w500", genre.image)}
        alt=""
      />
      <div className="bg-black-op absolute inset-0"></div>
      <span className="absolute scale-150 duration-200 group-hover:tracking-widest  left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        {genre.name}
      </span>
    </div>
  );
};

export default GenreCell;
