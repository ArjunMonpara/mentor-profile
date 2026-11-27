
import React from "react";

import mentor from "../data/mentor";

import ProfileHeader from "../components/ProfileHeader";
import SectionTitle from "../components/SectionTitle";
import SkillTag from "../components/SkillTag";

function Home() {
  return (
    <div>
      <ProfileHeader
        name={mentor.name}
        city={mentor.city}
        bio={mentor.bio}
      />

      <SectionTitle title="My Skills" />

      <div className="skills-container">
        {mentor.skills.map((skill, index) => (
          <SkillTag key={index} skill={skill} />
        ))}
      </div>
    </div>
  );
}

export default Home;
