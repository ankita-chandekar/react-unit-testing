import { configureStore } from "@reduxjs/toolkit";
import { render, screen } from "@testing-library/react";
import { Provider } from "react-redux";
import { MemoryRouter } from "react-router";
import userReducer from "../store/userSlice";
import UserProfile from "../UserProfile";
import React from "react";

jest.mock("react-router-dom", () => ({
  ...jest.requireActual("react-router-dom"),
  useParams: () => ({ id: "1" }),
}));

function renderWithStore(preloadedState) {
  const store = configureStore({
    reducer: { user: userReducer },
    preloadedState,
  });

  return render(
    <Provider store={store}>
      <MemoryRouter>
        <UserProfile />
      </MemoryRouter>
    </Provider>
  );
}

describe("User Profile Test Cases", () => {
  const initialState = {
    user: {
      users: [
        { id: 1, name: "Alice", email: "alice@gmail.com", role: "admin" },
        { id: 2, name: "Bob", email: "bob@gmail.com", role: "guest" },
      ],
      selectedUserId: 1,
    },
  };

  it("matches snapshot", () => {
    const { asFragment } = renderWithStore(initialState);
    expect(asFragment()).toMatchSnapshot();
  });

  it("should render User Profile", () => {
    const { container } = renderWithStore();

    expect(container).toBeTruthy();
  });

  it("should render User Profile on the basis of params", () => {
    const { container } = renderWithStore(initialState);

    expect(screen.getByText(/alice@gmail.com/i)).toBeTruthy();
  });
});
