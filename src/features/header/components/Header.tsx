import logo from "@/assets/gemflix-logo.svg";
import { Link } from "react-router";
import Nav from "./Nav";
import useAppSelector from "@/hooks/useAppSelector";

const Header = () => {
  const isAuthenticated = useAppSelector(
    (store) => store.auth.authState === "authenticated",
  );

  // console.log("header rerendered");

  return (
    <header className="fixed top-0 left-0 w-full z-20 flex justify-center bg-linear-[180deg,black,transparent]">
      <div className="w-page-width py-4 flex flex-wrap items-center">
        <Link to="/">
          <img src={logo} alt="Gemflix logo" className="w-35" />
        </Link>
        {isAuthenticated && <Nav />}
      </div>
    </header>
  );
};

export default Header;
