
import React from "react";
import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <NavLink to="/">Home</NavLink>
      <NavLink to="/sessions">Sessions</NavLink>
      <NavLink to="/book">Book</NavLink>
    </nav>
  );
}

export default Navbar;
