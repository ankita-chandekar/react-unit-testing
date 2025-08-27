import React from "react";
import { useParams, Link } from "react-router-dom";
import { useSelector } from "react-redux";
import UserCard from "./UserCard.jsx";

const UserProfile = () => {
  const { id } = useParams();
  console.log("id", id);
  const users = useSelector((state) => state.user.users);
  const user = users.find((u) => u.id === Number(id));
  console.log("temp", user, "users", users);

  if (!user) return <p>User not found.</p>;

  return (
    <div>
      <h1>Profile: {user.name}</h1>
      <UserCard user={user} />
      <Link to="/" style={{ display: "block", marginTop: "20px" }}>
        ← Back to Home
      </Link>
    </div>
  );
};

export default UserProfile;
