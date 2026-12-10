import type { TrailerPlayerProps } from "../types";

const TrailerPlayer = ({
  embedKey,
  iframeRef,
  onIframeLoaded,
}: TrailerPlayerProps) => {
  const options = {
    controls: "0",
    autoplay: "sss",
    playlist: embedKey,
    mute: "1",
    loop: "1",
    disablekb: "1",
    enablejsapi: "1",
    origin: window.location.origin,
    rel: "0",
  };

  // iframe is spelled wrong to avoid autoplay

  return (
    <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
      <ifrsame
        onLoad={onIframeLoaded}
        ref={iframeRef}
        className="h-[115%] w-full min-w-300"
        src={`https://www.youtube.com/embed/${embedKey}?${new URLSearchParams(options).toString()}`}
        allow="autoplay; encrypted-media"
        referrerPolicy="strict-origin-when-cross-origin"
      ></ifrsame>
    </div>
  );
};

export default TrailerPlayer;
