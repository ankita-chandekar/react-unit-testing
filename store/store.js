import { configureStore } from "@reduxjs/toolkit";
import userReducer from "./userSlice.js";
import themeReducer from "./themeSlice.js";

export const store = configureStore({
  reducer: {
    user: userReducer,
    theme: themeReducer,
  },
});
