import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import UserCard from "../UserCard";
import React from "react";

describe("UserCard Test Cases", () => {
  it("matches snapshot", () => {
    const { asFragment } = render(
      <UserCard
        user={{ name: "Alice", role: "admin", email: "alice@gmail.com" }}
      />
    );
    expect(asFragment()).toMatchSnapshot();
  });
  it("should render User Card", () => {
    const { container } = render(
      <UserCard
        user={{ name: "Alice", role: "admin", email: "alice@gmail.com" }}
      />
    );

    expect(container).toBeTruthy();
  });

  it("should render user details", () => {
    const { container } = render(
      <UserCard
        user={{ name: "Alice", role: "admin", email: "alice@gmail.com" }}
      />
    );
    expect(screen.getByText("Alice")).toBeInTheDocument();
  });

  it("should not render user details", () => {
    render(<UserCard user={null} />);

    expect(screen.queryByText("Alice")).not.toBeInTheDocument();
  });
});
