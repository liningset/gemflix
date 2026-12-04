import { RouterProvider } from "react-router";
import router from "@/app/router";
import useAuthStateListener from "@/hooks/useAuthStateListener";
import { QueryClientProvider } from "@tanstack/react-query";
import queryClient from "@/libs/queryClient";

const App = () => {
  useAuthStateListener();

  return (
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
    </QueryClientProvider>
  );
};

export default App;
