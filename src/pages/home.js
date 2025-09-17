import React from "react";
import { FaLinkedin, FaGithub, FaEnvelope } from "react-icons/fa";
import "../App.css";

function Home() {
  return (
    <div className="main-container">
      <div className="content-section">
        <h1>
          FREELANCE WEB DEVELOPMENT & <br />
          DATA ANALYTICS SERVICES
        </h1>
        <p className="subtitle">
          Modern websites and data-driven insights <br />
          for your business growth{" "}
          <span role="img" aria-label="rocket">🚀</span>
        </p>

        <div className="services-section">
          <div className="service-box">
            <div className="icon laptop"></div>
            <h2>WEB DESIGN & DEVELOPMENT</h2>
            <ul>
              <li>Website Design</li>
              <li>Portfolio Design</li>
              <li>Business Website Development</li>
              <li>UI & UX Designing</li>
            </ul>
          </div>

          <div className="service-box">
            <div className="icon bar-chart"></div>
            <h2>DATA ANALYTICS</h2>
            <ul>
              <li>Power BI Dashboard Creation</li>
              <li>Business Data Visualization</li>
              <li>Sales & Finance Reporting</li>
              <li>Data Entry & Analysis</li>
            </ul>
          </div>
        </div>

        <div>
          <h2 className="tagline">
            Your Idea, My Code. <br /> Your Data, My Insights.
          </h2>
        </div>

        <a href="/contact" className="cta-button">LET'S BUILD TOGETHER →</a>

        <div className="footer">
          <a href="https://www.linkedin.com/in/jeeva2309/" target="_blank" rel="noopener noreferrer"><FaLinkedin /></a>
          <a href="https://github.com/Jeeva2309" target="_blank" rel="noopener noreferrer"><FaGithub /></a>
          <a href="mailto:jeevasekar6369@gmail.com"><FaEnvelope /></a>
          <div className="qr-placeholder"></div>
        </div>
      </div>
    </div>
  );
}

export default Home;
