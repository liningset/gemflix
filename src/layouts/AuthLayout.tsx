import Header from "@/features/header/components/Header";
import collage from "@/assets/movies-collage.webp";
import { Outlet } from "react-router";
import useAuthStateListener from "@/hooks/useAuthStateListener";

const AuthLayout = () => {
  useAuthStateListener();
  return (
    <main className="w-screen h-screen relative flex justify-center items-center">
      <img
        className="absolute -z-10 w-full h-full object-cover object-center"
        src={collage}
        alt="movies collage"
      />
      <div className="absolute -z-10 inset-0 bg-overlay-500"></div>
      <Header />
      <Outlet />
    </main>
  );
};

export default AuthLayout;
