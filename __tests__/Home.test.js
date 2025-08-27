import { configureStore } from "@reduxjs/toolkit";
import "@testing-library/jest-dom";
import { fireEvent, render, screen } from "@testing-library/react";
import { Provider } from "react-redux";
import { MemoryRouter } from "react-router";
import Home from "../Home";
import userReducer from "../store/userSlice";
import React from "react";

jest.mock("../UserCard", () => ({ user }) => (
  <div data-testid="user-card">{user ? user.name : "No User"}</div>
));

const mockNavigate = jest.fn();
jest.mock("react-router-dom", () => {
  const actual = jest.requireActual("react-router-dom");
  return { ...actual, useNavigate: () => mockNavigate };
});

function renderWithStore(preloadedState) {
  const store = configureStore({
    reducer: { user: userReducer },
    preloadedState,
  });

  return render(
    <Provider store={store}>
      <MemoryRouter>
        <Home />
      </MemoryRouter>
    </Provider>
  );
}

describe("Home Component Test Cases", () => {
  const initialState = {
    user: {
      users: [
        { id: 1, name: "Alice" },
        { id: 2, name: "Bob" },
      ],
      selectedUserId: 1,
    },
  };

  it("matches snapshot", () => {
    const { asFragment } = renderWithStore(initialState);
    expect(asFragment()).toMatchSnapshot();
  });

  it("renders Home Component", () => {
    const { container } = renderWithStore();

    expect(container).toBeTruthy();
  });

  it("should render user in dropdown", () => {
    renderWithStore(initialState);
    expect(screen.getByText("User Info")).toBeInTheDocument();

    expect(screen.getByRole("option", { name: "Alice" })).toBeInTheDocument();
    expect(screen.getByRole("option", { name: "Bob" })).toBeInTheDocument();

    expect(screen.getByTestId("user-card")).toHaveTextContent("Alice");
  });

  it("dispatches selectUser on dropdown change", () => {
    renderWithStore(initialState);

    fireEvent.change(screen.getByRole("combobox"), {
      target: { value: "2" },
    });

    expect(screen.getByTestId("user-card")).toHaveTextContent("Bob");
  });

  it("navigates to user profile on button click", () => {
    renderWithStore(initialState);

    fireEvent.click(screen.getByRole("button", { name: "View Profile" }));

    expect(mockNavigate).toHaveBeenCalledWith("/user/1");
  });
});
