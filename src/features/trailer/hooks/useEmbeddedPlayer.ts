import { useEffect, useRef, useState } from "react";

const BASE_URL = "https://www.youtube.com";

const useEmbeddedPlayer = () => {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [muted, setMuted] = useState(true);
  const [started, setStarted] = useState(false);
  const [paused, setPaused] = useState(false);
  const observerRef = useRef<null | IntersectionObserver>(null);

  const subscribeToMessages = () => {
    iframeRef.current?.contentWindow?.postMessage(
      JSON.stringify({ event: "listening", id: 1, channel: "widget" }),
      BASE_URL,
    );
  };

  const attachObserver = () => {
    if (observerRef.current !== null) return;
    observerRef.current = new IntersectionObserver((entries) =>
      entries.forEach((entry) => setPaused(!entry.isIntersecting)),
    );
    observerRef.current.observe(iframeRef.current as Element);
  };

  const onIframeLoaded = () => {
    subscribeToMessages();
    attachObserver();
  };

  /*observer gets attached on iframe's onLoad event, then detached
    when this hook's caller gets unmounted which is "TrailerSection"*/
  useEffect(() => {
    return () => observerRef.current?.disconnect();
  }, []);

  useEffect(() => {
    if (started) return;
    const onIframeMessage = (e: MessageEvent) => {
      if (e.origin !== BASE_URL) return;

      const data = JSON.parse(e.data);
      if (data?.info?.currentTime > 0) setStarted(true);
    };
    window.addEventListener("message", onIframeMessage);

    return () => {
      window.removeEventListener("message", onIframeMessage);
    };
  }, [started]);

  useEffect(() => {
    if (!iframeRef.current?.contentWindow) return;
    iframeRef.current.contentWindow.postMessage(
      JSON.stringify({
        event: "command",
        func: muted ? "mute" : "unMute",
        args: [],
      }),
      BASE_URL,
    );
  }, [muted]);

  useEffect(() => {
    if (!iframeRef.current?.contentWindow) return;
    iframeRef.current.contentWindow.postMessage(
      JSON.stringify({
        event: "command",
        func: paused ? "pauseVideo" : "playVideo",
        args: [],
      }),
      BASE_URL,
    );
  }, [paused]);

  return {
    iframeRef,
    muted,
    started,
    toggleMute: () => setMuted((prev) => !prev),
    onIframeLoaded,
  };
};

export default useEmbeddedPlayer;
