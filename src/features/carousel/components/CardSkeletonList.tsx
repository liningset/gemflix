import CardSkeleton from "./CardSkeleton";

const CardSkeletonList = ({ length = 3 }) => {
  return (
    <div aria-hidden="true" className="flex items-center gap-4">
      {Array.from({ length }).map((_, index) => {
        return <CardSkeleton key={index} />;
      })}
    </div>
  );
};

export default CardSkeletonList;
