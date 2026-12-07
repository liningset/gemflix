import { useQuery } from "@tanstack/react-query";
import type { CardsListProps } from "../types";
import Card from "./Card";

const CardsList = ({ fn, queryKey }: CardsListProps) => {
  const { data } = useQuery({ queryKey, queryFn: fn });
  console.log(data);

  return (
    <div className="flex gap-4 w-full overflow-visible">
      {data?.results.map((result) => {
        return <Card data={result} key={result.id} />;
      })}
    </div>
  );
};

export default CardsList;
