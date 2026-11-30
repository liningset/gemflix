import { Outlet } from "react-router";
import Header from "@/features/header/components/Header";
import useAuthStateListener from "@/hooks/useAuthStateListener";

const MainLayout = () => {
  useAuthStateListener();

  return (
    <main>
      <Header />
      <Outlet />
    </main>
  );
};

export default MainLayout;
