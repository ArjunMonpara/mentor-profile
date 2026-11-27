
import React from "react";
import PropTypes from "prop-types";

function SessionPlan({ title, duration, fee, level = "Beginner" }) {
  return (
    <div className="session-card">
      <h3>{title}</h3>

      <p>Duration: {duration}</p>

      <p>Level: {level}</p>

      {fee === 0 ? (
        <p className="free">Fee waived</p>
      ) : (
        <p>Fee: ₹{fee}</p>
      )}
    </div>
  );
}

SessionPlan.propTypes = {
  title: PropTypes.string.isRequired,
  duration: PropTypes.string.isRequired,
  fee: PropTypes.number.isRequired,
  level: PropTypes.string
};

SessionPlan.defaultProps = {
  level: "Beginner"
};

export default SessionPlan;
