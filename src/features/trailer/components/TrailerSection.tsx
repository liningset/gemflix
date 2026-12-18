import useEmbeddedPlayer from "../hooks/useEmbeddedPlayer";
import usePromotedMovie from "../hooks/usePromotedMovie";
import Info from "./Info";
import TrailerFallback from "./TrailerFallback";
import TrailerPlayer from "./TrailerPlayer";

const TrailerSection = () => {
  const { movie, trailer, backdrop, logo } = usePromotedMovie();
  const { iframeRef, muted, started, toggleMute, onIframeLoaded } =
    useEmbeddedPlayer();

  return (
    <section
      id="trailer-section"
      className="relative min-h-screen bg-black flex items-center justify-center"
    >
      {trailer && (
        <TrailerPlayer
          embedKey={trailer?.key}
          iframeRef={iframeRef}
          onIframeLoaded={onIframeLoaded}
        />
      )}
      {!started && (
        <TrailerFallback
          backdrop_path={movie?.backdrop_path ?? backdrop?.file_path}
        />
      )}
      {movie && (
        <Info
          logo_path={logo?.file_path}
          title={movie?.title}
          overview={movie?.overview}
          toggleMute={toggleMute}
          muted={muted}
          started={started}
        />
      )}
      <div className="absolute bottom-0 left-0 right-0 h-[10vh] bg-linear-180 from-transparent to-background-900"></div>
      <div className="absolute inset-0 bg-linear-90 from-background-900 to-transparent"></div>
    </section>
  );
};

export default TrailerSection;
