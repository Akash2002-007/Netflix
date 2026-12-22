
import React from "react";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">NETFLIX</div>

      <ul className="nav-links">
        <li>Home</li>
        <li>TV Shows</li>
        <li>Movies</li>
        <li>New & Popular</li>
        <li>My List</li>
      </ul>

      <div className="nav-right">
        <span>🔍</span>
        <span>Kids</span>
        <span>🔔</span>
        <span className="profile">A</span>
      </div>
    </nav>
  );
}

export default Navbar;
