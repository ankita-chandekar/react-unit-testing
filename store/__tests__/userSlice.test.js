import reducer, { selectUser, fetchUsers } from "../userSlice";
import * as userService from "../../userService";
import { configureStore } from "@reduxjs/toolkit";

const mockUsers = [
  { id: 1, name: "Alice" },
  { id: 2, name: "Bob" },
];

jest.mock("../../userService");

describe("userSlice", () => {
  let initialState;

  beforeEach(() => {
    initialState = {
      users: [],
      selectedUserId: null,
      status: "idle",
    };
    jest.clearAllMocks();
  });

  it("should return the initial state", () => {
    expect(reducer(undefined, { type: undefined })).toEqual(initialState);
  });

  it("should handle selectUser", () => {
    const nextState = reducer(initialState, selectUser(2));
    expect(nextState.selectedUserId).toBe(2);
  });

  it("should handle fetchUsers.pending", () => {
    const action = { type: fetchUsers.pending.type };
    const nextState = reducer(initialState, action);
    expect(nextState.status).toBe("loading");
  });

  it("should handle fetchUsers.fulfilled", () => {
    const action = { type: fetchUsers.fulfilled.type, payload: mockUsers };
    const nextState = reducer(initialState, action);
    expect(nextState.status).toBe("succeeded");
    expect(nextState.users).toEqual(mockUsers);
    expect(nextState.selectedUserId).toBe(1);
  });

  it("should handle fetchUsers.fulfilled with empty payload", () => {
    const action = { type: fetchUsers.fulfilled.type, payload: [] };
    const nextState = reducer(initialState, action);
    expect(nextState.status).toBe("succeeded");
    expect(nextState.users).toEqual([]);
    expect(nextState.selectedUserId).toBe(null);
  });

  it("should handle fetchUsers.rejected", () => {
    const action = { type: fetchUsers.rejected.type };
    const nextState = reducer(initialState, action);
    expect(nextState.status).toBe("failed");
  });

  describe("async thunk fetchUsers", () => {
    it("dispatches fulfilled on success", async () => {
      userService.getUsers.mockResolvedValueOnce(mockUsers);
      const store = configureStore({ reducer: { user: reducer } });
      await store.dispatch(fetchUsers());
      const state = store.getState().user;
      expect(state.status).toBe("succeeded");
      expect(state.users).toEqual(mockUsers);
      expect(state.selectedUserId).toBe(1);
    });

    it("dispatches rejected on failure", async () => {
      userService.getUsers.mockRejectedValueOnce(new Error("fail"));
      const store = configureStore({ reducer: { user: reducer } });
      await store.dispatch(fetchUsers());
      const state = store.getState().user;
      expect(state.status).toBe("failed");
      expect(state.users).toEqual([]);
      expect(state.selectedUserId).toBe(null);
    });
  });
});
