import React from "react";
import ProfileCard from "./ProfileCard";

function ProfileContainer() {
  const profiles = [
    { name: "Alex", age: 25, bio: "A software engineer who loves hiking." },
    { name: "Taylor", age: 30, bio: "A designer passionate about photography." },
  ];

  return (
    <div>
      <h1>User Profiles</h1>
      <div className="profile-container">
        {profiles.map((profile, index) => (
          <ProfileCard key={index} {...profile} />
        ))}
      </div>
    </div>
  );
}

export default ProfileContainer;
