import Carousel from "@/features/carousel/components/Carousel";
import GenreSection from "@/features/genres/components/GenreSection";
import TrailerSection from "@/features/trailer/components/TrailerSection";

const BrowsePage = () => {
  return (
    <main className="text-heading bg-background-900 overflow-hidden">
      <TrailerSection />
      <div className="flex flex-col gap-8 -mbs-24 relative">
        <Carousel type="trending" />
        <GenreSection />
        <Carousel type="popular" />
        <Carousel type="upcoming" />
      </div>
    </main>
  );
};

export default BrowsePage;
