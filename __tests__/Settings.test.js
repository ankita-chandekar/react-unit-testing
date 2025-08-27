import { fireEvent, render, screen } from "@testing-library/react";
import Settings from "../Settings.jsx";
import { configureStore } from "@reduxjs/toolkit";
import "@testing-library/jest-dom";
import { Provider } from "react-redux";
import { MemoryRouter } from "react-router";
import themeReducer from "../store/themeSlice.js";
import React from "react";

function renderWithStore(preloadedState) {
  const store = configureStore({
    reducer: { theme: themeReducer },
    preloadedState,
  });

  return render(
    <Provider store={store}>
      <MemoryRouter>
        <Settings />
      </MemoryRouter>
    </Provider>
  );
}

describe("Settings Component Test Cases", () => {
  it("matches snapshot", () => {
    const { asFragment } = renderWithStore();
    expect(asFragment()).toMatchSnapshot();
  });

  it("render setting component", () => {
    const { container } = renderWithStore();

    expect(container).toBeTruthy();
  });

  it("should have default light theme", () => {
    renderWithStore();

    expect(screen.getByText("light")).toBeInTheDocument();
  });

  it("should change theme light to dark", () => {
    renderWithStore();

    const button = screen.getByRole("button");
    fireEvent.click(button);

    expect(screen.queryByText("light")).not.toBeInTheDocument();
    expect(screen.queryByText("dark")).toBeInTheDocument();
  });
});
