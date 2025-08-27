import { fireEvent, render, screen } from "@testing-library/react";
import App from "../App";
import "@testing-library/jest-dom";
import { Provider } from "react-redux";
import { MemoryRouter } from "react-router-dom";
import { store } from "../store/store";
import React from "react";

jest.mock("../theme.js", () => ({
  applyTheme: jest.fn(),
}));

const renderWithRouter = (initialEntries = ["/"]) =>
  render(
    <Provider store={store}>
      <MemoryRouter initialEntries={initialEntries}>
        <App />
      </MemoryRouter>
    </Provider>
  );

describe("Test App Component", () => {
  it("matches snapshot for App component", () => {
    const { asFragment } = renderWithRouter(["/"]);
    expect(asFragment()).toMatchSnapshot();
  });

  it("should render App component", () => {
    const { container } = renderWithRouter(["/"]);

    expect(container).toBeTruthy();
  });

  it("renders navigation links", () => {
    renderWithRouter(["/"]);
    expect(screen.getByText(/Home/i)).toBeInTheDocument();
    expect(screen.getByText(/Settings/i)).toBeInTheDocument();
  });

  it("navigates to Settings route", async () => {
    renderWithRouter(["/"]);
    fireEvent.click(screen.getByText(/Settings/i));
    expect(screen.getByText(/Current theme/i)).toBeInTheDocument();
  });
});
