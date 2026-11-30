import { changeAuthState } from "@/features/auth/authSlice";
import { supabase } from "@/libs/supabase";
import { useEffect } from "react";
import useAppDispatch from "./useAppDispatch";

const useAuthStateListener = () => {
  const dispatch = useAppDispatch();

  useEffect(() => {
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_, session) => {
      dispatch(
        changeAuthState(session !== null ? "authenticated" : "unauthenticated"),
      );
    });

    return () => subscription.unsubscribe();
  }, [dispatch]);
};

export default useAuthStateListener;
