import React from "react";
import { FaLinkedin, FaGithub, FaEnvelope } from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer" style={{
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      gap: "10px",
      padding: "20px 0"
    }}>
      <div style={{ display: "flex", gap: "18px" }}>
        <a href="https://www.linkedin.com/in/jeeva2309/" target="_blank" rel="noreferrer">
          <FaLinkedin />
        </a>
        <a href="https://github.com/Jeeva2309" target="_blank" rel="noreferrer">
          <FaGithub />
        </a>
        <a href="mailto:jeevasekar6369@gmail.com">
          <FaEnvelope />
        </a>
      </div>
      <p style={{ margin: 0 }}>© {new Date().getFullYear()} Jeeva | Freelance Services</p>
    </footer>
  );
}

export default Footer;
