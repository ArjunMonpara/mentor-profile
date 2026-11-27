
import React from "react";

import mentor from "../data/mentor";

import SectionTitle from "../components/SectionTitle";
import SessionPlan from "../components/SessionPlan";

function Sessions() {
  return (
    <div>
      <SectionTitle title="Available Sessions" />

      <div className="sessions-container">
        {mentor.sessions.map((session) => (
          <SessionPlan
            key={session.id}
            title={session.title}
            duration={session.duration}
            fee={session.fee}
            level={session.level}
          />
        ))}
      </div>
    </div>
  );
}

export default Sessions;
