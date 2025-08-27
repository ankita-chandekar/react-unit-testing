import { store } from "../store";
import { toggleTheme } from "../themeSlice";
import { selectUser } from "../userSlice";

describe("Redux store test cases", () => {
  it("should initialize state", () => {
    const state = store.getState();

    expect(state).toHaveProperty("user");
    expect(state).toHaveProperty("theme");
  });

  it("should update selected user when selectUser is dispatched", () => {
    store.dispatch(selectUser(2));
    const state = store.getState();

    expect(state.user.selectedUserId).toBe(2);
  });

  it("should update theme when toggleTheme is dispatched", () => {
    const prevMode = store.getState().theme.mode;

    expect(prevMode).toBe("light");

    store.dispatch(toggleTheme());
    const newMode = store.getState().theme.mode;

    expect(newMode).toBe("dark");
    expect(newMode).not.toBe(prevMode);
  });
});
