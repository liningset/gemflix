export type InfoProps = {
  title: string;
  overview: string;
  toggleMute: () => void;
  muted: boolean | null;
  started: boolean;
};

export type TrailerFallbackProps = { id: number | undefined };

export type TrailerPlayerProps = {
  embedKey: string;
  iframeRef: React.RefObject<HTMLIFrameElement | null>;
  onIframeLoaded: () => void;
};
