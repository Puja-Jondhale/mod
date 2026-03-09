import React from "react";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        {/* Logo */}
        <div className="footer-logo">
          <h2>Dribbble</h2>
        </div>

        {/* Links */}
        <div className="footer-links">
          <a href="#">For designers</a>
          <a href="#">Hire talent</a>
          <a href="#">Inspiration</a>
          <a href="#">Advertising</a>
          <a href="#">Blog</a>
          <a href="#">About</a>
          <a href="#">Careers</a>
          <a href="#">Support</a>
        </div>

        {/* Social icons */}
        <div className="footer-social">
          <span>𝕏</span>
          <span>f</span>
          <span>◎</span>
          <span>Ⓟ</span>
        </div>

      </div>

    </footer>
  );
}

export default Footer;