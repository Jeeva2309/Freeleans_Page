import React from "react";
import fullstack from "../assets/images/about/fullstack.jpg";
import dataanalytics from "../assets/images/about/DA.jpg";
import ui from "../assets/images/about/UI.jpg";
import reactImg from "../assets/images/about/react.jpg";
import py from "../assets/images/about/python.jpg";
import powerbi from "../assets/images/about/powerbi.jpg";

function About() {
  const specialists = [
    {
      name: "Role 1",
      role: "Full Stack Developer",
      img: fullstack,
    },
    {
      name: "Role 2",
      role: "Data Analyst",
      img: dataanalytics,
    },
    {
      name: "Role 3",
      role: "UI/UX Designer",
      img: ui,
    },
    {
      name: "Role 4",
      role: "React Developer",
      img: reactImg,
    },
    {
      name: "Role 5",
      role: "Python Developer",
      img: py,
    },
    {
      name: "Role 6",
      role: "Power BI Expert",
      img: powerbi,
    },
  ];

  return (
    <div className="about-container">
      {/* Specialist cards */}
      {specialists.map((person, index) => (
        <div key={index} className="about-card">
          <img src={person.img} alt={person.name} />
          <h3>{person.name}</h3>
          <p>{person.role}</p>
        </div>
      ))}
    </div>
  );
}

export default About;
