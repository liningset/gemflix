import Header from "@/features/header/Header";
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
      <div className="absolute inset-0 bg-[rgba(0,0,0,0.5)]"></div>
      <Header />
      <Outlet />
    </main>
  );
};

export default AuthLayout;
