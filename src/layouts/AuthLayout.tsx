import Header from "@/features/header/components/Header";
import collage from "@/assets/movies-collage.png";
import { Outlet } from "react-router";

const AuthLayout = () => {
  return (
    <main className="w-screen h-screen relative">
      <img
        className="absolute w-full h-full object-cover object-center"
        src={collage}
        alt="movies collage"
      />
      <div className="absolute inset-0 bg-overlay-500"></div>
      <Header />
      <Outlet />
    </main>
  );
};

export default AuthLayout;
