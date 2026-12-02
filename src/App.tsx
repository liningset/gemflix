import { RouterProvider } from "react-router";
import router from "@/app/router";
import useAuthStateListener from "@/hooks/useAuthStateListener";

const App = () => {
  useAuthStateListener();

  return <RouterProvider router={router} />;
};

export default App;
