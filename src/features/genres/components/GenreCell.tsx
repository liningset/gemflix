import type { GenreCellProps } from "../types";

const GenreCell = ({ genre }: GenreCellProps) => {
  return (
    <div className="flex items-center text-sm sm:text-base justify-center text-center hover:bg-gray-600 duration-200 bg-gray-400 rounded-md aspect-video p-2">
      {genre.name}
    </div>
  );
};

export default GenreCell;
