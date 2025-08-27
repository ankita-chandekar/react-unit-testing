import React from "react";

const UserCard = ({ user }) => {
  if (!user) return null;

  return (
    <div className="user-info" style={{ textAlign: "center" }}>
      {/* <img src={user.avatar} alt="Avatar" className="avatar" /> */}
      <p>
        <strong>Name:</strong> {user.name}
      </p>
      <p>
        <strong>Email:</strong> {user.email}
      </p>
      <p>
        <strong>Role:</strong> {user.role}
      </p>
    </div>
  );
};

export default UserCard;
