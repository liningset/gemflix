import Carousel from "@/features/carousel/components/Carousel";
import TrailerSection from "@/features/trailer/components/TrailerSection";

const BrowsePage = () => {
  return (
    <main className="text-heading bg-background-900 overflow-hidden">
      <TrailerSection />
      <div className="flex flex-col gap-8 -mbs-24 relative">
        <Carousel type="trending" />
        <Carousel type="nowPlaying" />
        <Carousel type="popular" />
        <Carousel type="topRated" />
        <Carousel type="upcoming" />
      </div>
    </main>
  );
};

export default BrowsePage;
