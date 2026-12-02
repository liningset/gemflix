import { Outlet } from "react-router";
import Header from "@/features/header/components/Header";
import useAuthRedirect from "@/hooks/useAuthRedirect";

const MainLayout = () => {
  useAuthRedirect();

  return (
    <main className="bg-background-900 h-screen">
      <Header />
      <Outlet />
    </main>
  );
};

export default MainLayout;
