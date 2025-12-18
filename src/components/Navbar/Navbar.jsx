import React from "react";
import "./Navbar.css";
import logo from "../../assets/logo.png";
import profile from "../../assets/profile.png";


function navbar() {
  return (
    <div className="navbar">
      <div className="navbar-left">
        <img src={logo} alt="" />
        <ul>
          <li>Home</li>
          <li>TV Shows</li>
          <li>Movies</li>
        </ul>
      </div>
      <div className="navbar-right">
        <p>Anand</p>
        <div className="navbar-profile">
          <img src={profile} alt="" className="profile" />
          
        </div>
      </div>
    </div>
  );
}

export default navbar;
