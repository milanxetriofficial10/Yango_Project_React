import React from "react";
import "./css/Footer.css";
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="footer">
      {/* Top section */}
      <div className="footer-top">
        <div className="footer-logo">
          <img src="src/assets/yangologo-removebg-preview.png" alt="Yango Logo" />
        </div>

        <div className="footer-links">
          <ul>
            <li><a href="/riders">Riders</a></li>
            <li><a href="/drivers">Drivers</a></li>
            <li><a href="/company">Company</a></li>
            <li><a href="/partner">Partner</a></li>
          </ul>
        </div>

        <div className="footer-contact">
          <p>Email: support@yango.com</p>
          <p>Phone: +977 123 456 789</p>
          <select className="language-select">
            <option value="en">English</option>
            <option value="np">Nepali</option>
          </select>
        </div>

        <div className="footer-social">
          <a href="#"><FaFacebookF /></a>
          <a href="#"><FaTwitter /></a>
          <a href="#"><FaInstagram /></a>
          <a href="#"><FaLinkedinIn /></a>
        </div>
      </div>

      {/* Bottom section */}
      <div className="footer-bottom">
        <p>© 2026 Yango. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
