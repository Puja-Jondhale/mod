import React from "react";
import "./Header.css";

function Header() {
  return (
    <header className="header">
      <div className="logo">
        <span className="logo-icon">⚡</span>
        <h2>Windore</h2>
      </div>

      <nav className="nav">
        <a href="#">Home</a>
        <a href="#">About</a>
        <a href="#">Product</a>
        <a href="#">Services</a>
        <a href="#">Benefits</a>
      </nav>

      <div className="buttons">
        <button className="contact">Contact us</button>
        <button className="register">Registration</button>
      </div>
    </header>
  );
}

export default Header;