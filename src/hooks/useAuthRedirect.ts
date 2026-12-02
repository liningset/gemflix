import { useLocation, useNavigate } from "react-router";
import useAppSelector from "./useAppSelector";
import { useEffect } from "react";
import { allowRoute } from "@/libs/utils";

const useAuthRedirect = () => {
  const authState = useAppSelector((store) => store.auth.authState);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (authState === "loading") return;
    const allowed = allowRoute(location.pathname, authState);
    if (allowed) return;
    sessionStorage.setItem("prevPathname", location.pathname);
    navigate("/");

    /* didn't include location.pathname on purpose because middlewares 
    already handle the route changes */
  }, [authState, navigate]);
};

export default useAuthRedirect;
