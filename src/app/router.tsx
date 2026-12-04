import LoginForm from "@/features/auth/components/LoginForm";
import SignupForm from "@/features/auth/components/SignupForm";
import AuthLayout from "@/layouts/AuthLayout";
import MainLayout from "@/layouts/MainLayout";
import { createBrowserRouter, redirect } from "react-router";
import store from "./store";
import AuthLoadingPage from "@/pages/AuthLoadingPage";
import type { AuthState } from "@/features/auth/types";
import { allowRoute } from "@/libs/utils";
import BrowsePage from "@/pages/BrowsePage";

const redirectIf = (request: Request, state: AuthState) => {
  const authStateRedux = store.getState().auth.authState;
  const requestedPathname = new URL(request.url).pathname;
  const allowed = allowRoute(requestedPathname, authStateRedux);

  if (allowed && authStateRedux !== state) return;
  sessionStorage.setItem("prevPathname", requestedPathname);
  throw redirect("/");
};

const router = createBrowserRouter([
  {
    path: "/",
    element: <AuthLoadingPage />,
  },
  {
    element: <MainLayout />,
    middleware: [({ request }) => redirectIf(request, "unauthenticated")],
    children: [
      { path: "browse", element: <BrowsePage /> },
      { path: "search", element: null },
    ],
  },
  {
    element: <AuthLayout />,
    middleware: [({ request }) => redirectIf(request, "authenticated")],
    children: [
      { path: "login", element: <LoginForm /> },
      { path: "signup", element: <SignupForm /> },
    ],
  },
]);

export default router;
