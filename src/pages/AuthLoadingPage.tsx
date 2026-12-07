import useAppSelector from "@/hooks/useAppSelector";
import { useNavigate } from "react-router";
import { allowRoute } from "@/libs/utils";
import { useEffect } from "react";

const AuthLoadingPage = () => {
  const authState = useAppSelector((store) => store.auth.authState);
  const navigate = useNavigate();

  useEffect(() => {
    if (authState === "loading") return;

    const prevPath = sessionStorage.getItem("prevPathname") ?? "";
    const prevAllowed = allowRoute(prevPath, authState);

    if (authState === "authenticated") {
      navigate(prevAllowed ? prevPath : "/browse", {
        replace: true,
      })?.then(() => sessionStorage.setItem("prevPathname", "/"));
    }

    if (authState === "unauthenticated") {
      navigate(prevAllowed ? prevPath : "/login", {
        replace: true,
      })?.then(() => sessionStorage.setItem("prevPathname", "/"));
    }
  }, [authState, navigate]);

  return (
    <div className="min-h-screen w-full text-heading text-3xl flex justify-center items-center bg-background-900">
      Cheking authentication...
    </div>
  );
};

export default AuthLoadingPage;
