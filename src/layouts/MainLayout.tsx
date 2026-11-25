import { Outlet } from "react-router";
import Header from "@/features/header/components/Header";

const MainLayout = () => {
  return (
    <main>
      <Header />
      <Outlet />
    </main>
  );
};

export default MainLayout;
