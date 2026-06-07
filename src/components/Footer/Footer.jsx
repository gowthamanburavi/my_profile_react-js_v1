import React from "react";

export const Footer = () => {
  return (
    <footer>
      <div className="footer-content">
        <div className="footer-logo nav-logo">&#10092;&#10100; Gowtham &#10101;&#10093;</div>
        <div className="footer-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>
        <div className="footer-copy">
          &copy; {new Date().getFullYear()} gtmar.one. All rights reserved.
        </div>
        <div className="footer-built">
          Built with <span style={{ color: '#ff8a80' }}>❤</span> by <a href="https://github.com/gowthamanburavi" target="_blank" rel="noopener noreferrer">Gowtham Anburavi</a>
        </div>
      </div>
    </footer>
  );
};
