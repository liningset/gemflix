import usePromotedMovie from "../hooks/usePromotedMovie";
import Info from "./Info";
import TrailerEmbed from "./TrailerEmbed";

const TrailerSection = () => {
  const { movie, trailer } = usePromotedMovie();
  return (
    <section className="relative min-h-screen bg-blue-200 flex items-center justify-center">
      {trailer && <TrailerEmbed embedKey={trailer?.key} />}
      {movie && <Info title={movie?.title} overview={movie?.overview} />}
      <div className="absolute bottom-0 left-0 right-0 h-[10vh] bg-linear-180 from-transparent to-background-900"></div>
      <div className="absolute inset-0 bg-linear-90 from-background-900 to-transparent"></div>
    </section>
  );
};

export default TrailerSection;
