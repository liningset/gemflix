export type InfoProps = {
  logo_path: string | undefined;
  title: string;
  overview: string;
  toggleMute: () => void;
  muted: boolean | null;
  started: boolean;
};

export type TrailerFallbackProps = { backdrop_path: string | undefined };

export type TrailerPlayerProps = {
  embedKey: string;
  iframeRef: React.RefObject<HTMLIFrameElement | null>;
  onIframeLoaded: () => void;
};
