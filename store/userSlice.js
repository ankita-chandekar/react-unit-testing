import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { getUsers } from "../userService.js";

export const fetchUsers = createAsyncThunk("user/fetchUsers", async () => {
  const users = await getUsers();
  return users;
});

const userSlice = createSlice({
  name: "user",
  initialState: {
    users: [],
    selectedUserId: null,
    status: "idle",
  },
  reducers: {
    selectUser: (state, action) => {
      state.selectedUserId = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.users = action.payload;
        state.selectedUserId = action.payload[0]?.id || null;
        state.status = "succeeded";
      })
      .addCase(fetchUsers.rejected, (state) => {
        state.status = "failed";
      });
  },
});

export const { selectUser } = userSlice.actions;

export default userSlice.reducer;
