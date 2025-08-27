import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import UserCard from "./UserCard.jsx";
import { selectUser } from "./store/userSlice.js";

const Home = () => {
  const users = useSelector((state) => state.user.users);
  const selectedUserId = useSelector((state) => state.user.selectedUserId);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const selectedUser = users.find((u) => u.id === selectedUserId);

  const handleChange = (e) => {
    dispatch(selectUser(Number(e.target.value)));
  };

  return (
    <div>
      <h1>User Info</h1>
      <select value={selectedUserId || ""} onChange={handleChange}>
        {users.map((user) => (
          <option key={user.id} value={user.id}>
            {user.name}
          </option>
        ))}
      </select>

      <UserCard user={selectedUser} />

      {selectedUser && (
        <button
          onClick={() => navigate(`/user/${selectedUser.id}`)}
          style={{ marginTop: "16px" }}
        >
          View Profile
        </button>
      )}
    </div>
  );
};

export default Home;
