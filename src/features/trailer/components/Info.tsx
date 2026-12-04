import Actions from "./Actions";

type InfoProps = { title: string; overview: string };

const Info = ({ title, overview }: InfoProps) => {
  return (
    <div className="w-page-width z-10">
      <div className="flex flex-col gap-4 max-w-110">
        <h1 className="font-heading text-4xl font-bold">{title}</h1>
        <p className="text-paragraph line-clamp-5 text-sm">{overview}</p>
        <Actions />
      </div>
    </div>
  );
};

export default Info;
