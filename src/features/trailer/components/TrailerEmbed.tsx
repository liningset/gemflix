type TrailerEmbedProps = { embedKey: string };

const TrailerEmbed = ({ embedKey }: TrailerEmbedProps) => {
  return (
    <div className="absolute inset-0 flex items-center overflow-hidden">
      <iframe
        className="h-[115%] w-full"
        src={`https://www.youtube.com/embed/${embedKey}?controls=0&autoplay=0&mute=1`}
        title="YouTube video player"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerPolicy="strict-origin-when-cross-origin"
      ></iframe>
    </div>
  );
};

export default TrailerEmbed;
