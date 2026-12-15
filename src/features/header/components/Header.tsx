import logo from "@/assets/gemflix-logo.svg";
import { Link } from "react-router";
import EndNav from "./EndNav";
import useAppSelector from "@/hooks/useAppSelector";
import { cn } from "@/libs/utils";
import useGradientObserver from "../hooks/useGradientObserver";
import MiddleNav from "./MiddleNav";

const Header = () => {
  const isAuthenticated = useAppSelector(
    (store) => store.auth.authState === "authenticated",
  );
  const { showGradient } = useGradientObserver();

  return (
    <header
      className={cn(
        `fixed top-0 left-0 w-full z-50 transition-colors duration-300 ease flex justify-center bg-linear-180 from-black to-transparent`,
        !showGradient && "bg-background-900",
      )}
    >
      <div className="w-page-width py-4 flex flex-wrap justify-between items-center">
        <Link to="/">
          <img src={logo} alt="Gemflix logo" className="w-35" />
        </Link>
        {isAuthenticated && <MiddleNav />}
        {isAuthenticated && <EndNav />}
      </div>
    </header>
  );
};

export default Header;
