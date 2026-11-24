import { Outlet } from "react-router";
import Header from "@/features/header/Header";

const MainLayout = () => {
  return (
    <main>
      <Header />
      <Outlet />
    </main>
  );
};

export default MainLayout;
