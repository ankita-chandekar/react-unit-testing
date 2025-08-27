import { getUsers } from "../userService";

describe("User Service Test Cases", () => {
  it("should render user service", async () => {
    const result = await getUsers();

    expect(result[0]).toMatchObject({
      id: 1,
      name: "Emily",
      email: "Emily@example.com",
      role: "Admin",
      avatar: "https://api.dicebear.com/7.x/adventurer/svg?seed=Emily",
    });
  });
});
