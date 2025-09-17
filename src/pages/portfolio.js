import React from "react";
import myPhoto from "../assets/images/portfolio/my photo.jpg"; // adjust the path as needed


function Portfolio() {
  return (
    <div className="portfolio-container">
      {/* Hero Section */}
      <div className="hero">
        <img
          src={myPhoto}
          alt="Jeeva S"
          style={{
            width: "150px",
            height: "200px",
            borderRadius: "50%",
            objectFit: "cover",
            marginBottom: "18px",
            border: "4px solid #ffd700",
            boxShadow: "0 2px 12px rgba(0,0,0,0.15)"
          }}
        />
        <h1>
          Hi, I'm <span>Jeeva S</span>
        </h1>
        <p>Full Stack Developer & Data Analyst</p>
      </div>

      {/* Skills */}
      <section className="section">
        <h2>✨ Skills</h2>
        <div className="card-grid">
          <div className="card">Python, Java, JavaScript, HTML, CSS</div>
          <div className="card">Full Stack Development, Data Analytics</div>
          <div className="card">React.js, Flask, Streamlit</div>
          <div className="card">Power BI, Excel, Git, VS Code</div>
          <div className="card">Leadership, Teamwork, Communication</div>
        </div>
      </section>

      {/* Experience */}
      <section className="section">
        <h2>💼 Experience</h2>
        <div className="card">
          <h3>Data Analytics Intern – VDart Inc.</h3>
          <p><em>Present</em></p>
          <ul>
            <li>Performed analytics on datasets for reporting and insights.</li>
            <li>Collaborated with business & analytics teams for strategies.</li>
            <li>Generated weekly reports for planning.</li>
          </ul>
        </div>
      </section>

      {/* Education */}
      <section className="section">
        <h2>🎓 Education</h2>
        <div className="card">
          <p><strong>B.Tech AI & Data Science</strong> – Saranathan College of Engineering (CGPA: 7.92)</p>
          <p><strong>Higher Secondary (Bio-Maths)</strong> – St. Patrick Hr. Sec. School (83%)</p>
        </div>
      </section>

      {/* Projects */}
      <section className="section">
        <h2>🚀 Projects</h2>
        <div className="card-grid">
          <div className="card">
            <h3>Food Link</h3>
            <p>Surplus food donation app with ML + NGO matching.</p>
          </div>
          <div className="card">
            <h3>PhonePe Plus</h3>
            <p>Interactive Streamlit dashboard with Plotly & 3D maps.</p>
          </div>
          <div className="card">
            <h3>Virtual Herbal Garden</h3>
            <p>Immersive 3D visualization of medicinal plants (SIH 2024).</p>
          </div>
        </div>
      </section>

      {/* Certificates */}
      <section className="section">
        <h2>📜 Certificates</h2>
        <div className="card-grid">
          <div className="card">Neural Networks – K Ramakirishna College</div>
          <div className="card">Python – Simplilearn</div>
          <div className="card">Full Stack Development – Udemy</div>
        </div>
      </section>

      {/* Contact */}
      <section className="section contact">
        <h2>📬 Get in Touch</h2>
        <p>📧 <a href="mailto:jeevasekar6369@gmail.com">jeevasekar6369@gmail.com</a></p>
        <p>📞 6369895046</p>
        <p>🔗 <a href="https://linkedin.com/in/jeeva2309" target="_blank" rel="noreferrer">LinkedIn</a></p>
      </section>
    </div>
  );
}

export default Portfolio;
