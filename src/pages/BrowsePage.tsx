import Carousel from "@/features/carousel/components/Carousel";
import GenreSection from "@/features/genres/components/GenreSection";
import TopTenSection from "@/features/top-ten/components/TopTenSection";
import TrailerSection from "@/features/trailer/components/TrailerSection";

const BrowsePage = () => {
  return (
    <main className="text-heading bg-background-900 overflow-hidden">
      <TrailerSection />
      <div className="flex flex-col gap-8 -mbs-24 relative">
        <Carousel type="trending" />
        <GenreSection />
        <div id="movies" className="scroll-mt-40">
          <Carousel type="popular" />
          <TopTenSection type="movies" />
          <Carousel type="upcoming" />
        </div>
        <div id="tv-shows" className="scroll-mt-40">
          <Carousel type="popular" />
          <TopTenSection type="tvShows" />
          <Carousel type="upcoming" />
        </div>
      </div>
    </main>
  );
};

export default BrowsePage;
