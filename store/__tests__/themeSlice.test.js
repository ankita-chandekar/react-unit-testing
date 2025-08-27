import themeReducer, { toggleTheme } from "../themeSlice";

describe("themeSlice test cases", () => {
  it("should return the initial state", () => {
    expect(themeReducer(undefined, { type: undefined })).toEqual({
      mode: "light",
    });
  });

  it("should toggle mode from light to dark", () => {
    const initialState = { mode: "light" };
    const nextState = themeReducer(initialState, toggleTheme());
    expect(nextState).toEqual({ mode: "dark" });
  });

  it("should toggle mode from dark to light", () => {
    const initialState = { mode: "dark" };
    const nextState = themeReducer(initialState, toggleTheme());
    expect(nextState).toEqual({ mode: "light" });
  });
});
