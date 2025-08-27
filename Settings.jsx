import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { toggleTheme } from "./store/themeSlice.js";

const Settings = () => {
  const theme = useSelector((state) => state.theme.mode);
  const dispatch = useDispatch();

  return (
    <div>
      <h1>Settings</h1>
      <p>
        Current theme: <strong>{theme}</strong>
      </p>
      <button onClick={() => dispatch(toggleTheme())}>Toggle Theme</button>
    </div>
  );
};

export default Settings;
