import React, { useEffect } from "react";
import { Routes, Route, Link } from "react-router-dom";
import Home from "./Home.jsx";
import UserProfile from "./UserProfile.jsx";
import Settings from "./Settings.jsx";
import { useDispatch, useSelector } from "react-redux";
import { applyTheme } from "./theme.js";
import { fetchUsers } from "./store/userSlice.js";
// import "./style.css";

const App = () => {
  const dispatch = useDispatch();
  const theme = useSelector((state) => state.theme.mode);

  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);

  useEffect(() => {
    applyTheme(theme);
  }, [theme]);

  return (
    <div className="container">
      <nav
        style={{
          marginBottom: "20px",
          display: "flex",
          gap: "20px",
          justifyContent: "center",
        }}
      >
        <Link to="/">Home</Link>
        <Link to="/settings">Settings</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/user/:id" element={<UserProfile />} />
        <Route path="/settings" element={<Settings />} />
      </Routes>
    </div>
  );
};

export default App;
