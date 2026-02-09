import React from "react";
import "./css/Navbar.css";

const Navbar = () => {
  return (
    <header className="navbar-container">
      <nav className="navbar">
        {/* Logo */}
        <div className="navbar-logo">
          <a href="/">
            <img src="src/assets/yangologo-removebg-preview.png" alt="Yango Logo" />
          </a>
        </div>

        {/* Center Links */}
        <ul className="navbar-links">
          <li><a href="/riders">Home</a></li>
          <li><a href="/riders">Riders</a></li>
          <li><a href="/drivers">Drivers</a></li>
          <li><a href="/company">Company</a></li>
          <li><a href="Contact">Contact</a></li>
        </ul>

        {/* Right Side */}
        <div className="navbar-right">
          <button className="btn get-app">Get the App</button>

          {/* Language Selector */}
          <select className="language-select">
            <option value="en">English</option>
            <option value="np">Nepali</option>
          </select>

        
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
