import store from "@/app/store";
import { render } from "@testing-library/react";
import { Provider } from "react-redux";
import { BrowserRouter } from "react-router";

export const renderForm = (Component: React.ReactNode) => {
  render(
    <BrowserRouter>
      <Provider store={store}>{Component}</Provider>
    </BrowserRouter>,
  );
};
