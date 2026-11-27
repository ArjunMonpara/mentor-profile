
import React from "react";

function ProfileHeader({ name, city, bio }) {
  return (
    <div className="profile-header">
      <h1>{name}</h1>
      <h3>{city}</h3>

      {bio.map((line, index) => (
        <p key={index}>{line}</p>
      ))}
    </div>
  );
}

export default ProfileHeader;
