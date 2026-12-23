import { topTenTypes } from "../constants";
import type { AllowedTopTenType, TopTenSectionProps } from "../types";
import TopTenGrid from "./TopTenGrid";

const TopTenSection = <T extends AllowedTopTenType>({
  type,
}: TopTenSectionProps<T>) => {
  const config = topTenTypes[type];
  return (
    <div className="pb-16 w-page-width flex flex-col gap-4 mx-auto">
      <h3 className="z-40 relative text-2xl font-heading">{config.title}</h3>
      <TopTenGrid config={config} />
    </div>
  );
};

export default TopTenSection;
