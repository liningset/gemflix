const GenreGridSkeleton = ({ length = 8 }) => {
  return (
    <div className="grid w-full gap-2 grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
      {Array.from({ length }).map((_, i) => {
        return (
          <div
            key={i}
            className="bg-background-500 rounded-md aspect-video"
          ></div>
        );
      })}
    </div>
  );
};

export default GenreGridSkeleton;
