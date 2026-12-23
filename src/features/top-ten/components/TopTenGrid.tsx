import useTopTenList from "../hooks/useTopTenList";
import type { TopTenGridProps } from "../types";
import TopCard from "./TopCard";

const TopTenGrid = ({ config }: TopTenGridProps) => {
  const { list } = useTopTenList(config);
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5">
      {list.map((data, i) => {
        return <TopCard data={data} rankOrder={i + 1} key={data.id} />;
      })}
    </div>
  );
};

export default TopTenGrid;
