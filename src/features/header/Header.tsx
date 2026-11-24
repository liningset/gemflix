import logo from "@/assets/gemflix-logo.svg";
import redProfile from "@/assets/profile-red-face.jpg";
import geminiIcon from "@/assets/gemini-icon.svg";

const Header = () => {
  return (
    <header className="fixed top-0 left-0 w-full z-20 flex justify-center bg-linear-[180deg,black,transparent]">
      <div className="w-[90vw] max-w-350 py-4 flex flex-wrap items-center">
        <img src={logo} alt="Gemflix logo" className="w-35" />
        <nav className="flex ms-auto gap-2">
          <button className="flex gap-1 items-center bg-black rounded-lg text-sm py-2 px-4 text-white">
            <img className="w-4" src={geminiIcon} />
            Search
          </button>
          <div className="w-10 aspect-square overflow-hidden rounded-lg">
            <img className="w-full h-full" src={redProfile} alt="profile" />
          </div>
          <button className="text-white">(Sign out)</button>
        </nav>
      </div>
    </header>
  );
};

export default Header;
