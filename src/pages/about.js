import React from "react";


function About() {
  return (
    <div className="about-page">
      {/* Intro Section */}
      <section className="about-intro">
        <h1>About Me</h1>
        <p>
          I’m <strong>Jeeva</strong>, a final-year B.Tech student specializing in 
          <strong> AI & Data Science</strong>. I have strong experience in 
          <strong> Full Stack Development</strong> and 
          <strong> Data Analytics</strong>. Skilled in Python, JavaScript, and modern web tools, 
          I am passionate about building robust, user-centric web apps and 
          delivering actionable insights from data 🚀.
        </p>
      </section>

      {/* Skills Section */}
      <section className="about-section">
        <h2>Skills</h2>
        <ul>
          <li><strong>Languages:</strong> Python, Java, HTML, CSS, JavaScript</li>
          <li><strong>Domain:</strong> Full Stack Development, Data Analytics (Excel), Data Visualization</li>
          <li><strong>Frameworks:</strong> Flask, Streamlit, React.js</li>
          <li><strong>Tools:</strong> MS Excel, Power BI, VS Code, Canva, Git</li>
          <li><strong>Soft Skills:</strong> Leadership, Team Collaboration, Problem Solving, Communication</li>
        </ul>
      </section>

      {/* Experience Section */}
      <section className="about-section">
        <h2>Professional Experience</h2>
        <div className="experience-card">
          <h3>Data Analytics Intern – VDart Inc.</h3>
          <p><em>Present</em></p>
          <ul>
            <li>Performed data analytics on domain-based datasets for reporting and analysis.</li>
            <li>Collaborated with analytics and business teams to translate data into insights.</li>
            <li>Generated weekly analytical reports to assist in strategic planning.</li>
          </ul>
        </div>
      </section>

      {/* Education Section */}
      <section className="about-section">
        <h2>Education</h2>
        <p><strong>B.Tech in AI & Data Science</strong> – Saranathan College of Engineering (CGPA 7.92)</p>
        <p><strong>Higher Secondary (Bio-Maths)</strong> – St. Patrick Hr. Sec. School (83%)</p>
      </section>

      {/* Projects Section */}
      <section className="about-section">
        <h2>Projects</h2>
        <ul>
          <li><strong>Food Link (Ongoing):</strong> Surplus food donation app with image processing, ML, and NGO matching.</li>
          <li><strong>PhonePe Plus:</strong> Interactive Streamlit dashboard using Plotly & 3D maps for digital payment insights.</li>
          <li><strong>Virtual Herbal Garden:</strong> Immersive 3D visualization platform for medicinal plants (SIH 2024).</li>
        </ul>
      </section>

      {/* Certificates Section */}
      <section className="about-section">
        <h2>Certificates</h2>
        <ul>
          <li>Neural Networks – K Ramakirishna College of Engineering</li>
          <li>Python – Simplilearn</li>
          <li>Full Stack Development – Udemy</li>
        </ul>
      </section>

      {/* Contact Links */}
      <section className="about-section contact-info">
        <h2>Contact</h2>
        <p>📧 <a href="mailto:jeevasekar6369@gmail.com">jeevasekar6369@gmail.com</a></p>
        <p>📞 6369895046</p>
        <p>🔗 <a href="https://linkedin.com/in/jeeva2309" target="_blank" rel="noreferrer">LinkedIn Profile</a></p>
      </section>
    </div>
  );
}

export default About;
