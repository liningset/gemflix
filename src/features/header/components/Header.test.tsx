import { screen, render, cleanup } from "@testing-library/react";
import { it, describe, expect, afterEach } from "vitest";
import Header from "./Header";
import { Provider } from "react-redux";
import { rootReducer } from "@/app/store";
import { BrowserRouter } from "react-router";
import { configureStore } from "@reduxjs/toolkit";
import type { AuthState } from "@/features/auth/types";

const renderHeader = (defaultAuthState: AuthState) => {
  const store = configureStore({
    reducer: rootReducer,
    preloadedState: { auth: { authState: defaultAuthState } },
  });

  render(
    <BrowserRouter>
      <Provider store={store}>
        <Header />
      </Provider>
    </BrowserRouter>,
  );
};

afterEach(() => cleanup());

describe("header tests", () => {
  it("should render header logo", () => {
    renderHeader("loading");

    expect(screen.getByAltText("Gemflix logo")).toBeInTheDocument();
  });

  it("should render nav when user is authenticated", () => {
    renderHeader("authenticated");

    expect(screen.getByAltText("profile")).toBeInTheDocument();
    expect(screen.getByAltText("gemini logo")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Search$/ })).toBeInTheDocument();
  });

  it("should not render nav when user is unauthenticated", () => {
    renderHeader("unauthenticated");

    expect(screen.queryByAltText("profile")).not.toBeInTheDocument();
    expect(screen.queryByAltText("gemini logo")).not.toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: /Search$/ }),
    ).not.toBeInTheDocument();
  });
});
