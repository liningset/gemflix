import redProfile from "@/assets/profile-red-face.jpg";
import geminiIcon from "@/assets/gemini-icon.svg";

const Nav = () => {
  return (
    <nav className="flex ms-auto gap-2 font-heading">
      <button className="flex gap-1 items-center bg-background-500-op hover:bg-background-500 rounded-lg text-sm p-2 text-paragraph">
        <img className="w-4" alt="gemini logo" src={geminiIcon} />
        Search
      </button>
      <div className="w-10 aspect-square overflow-hidden rounded-lg">
        <img className="w-full h-full" src={redProfile} alt="profile" />
      </div>
      <button className="text-white">(Sign out)</button>
    </nav>
  );
};

export default Nav;
