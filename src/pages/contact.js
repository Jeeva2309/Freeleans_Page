import React, { useRef, useState } from "react";
import emailjs from "emailjs-com";
import "../App.css"; // keep all styles inside App.css

function Contact() {
  const form = useRef();
  const [status, setStatus] = useState("");

  const sendEmail = (e) => {
    e.preventDefault();
    setStatus("⏳ Sending...");

    emailjs
      .sendForm(
        "your_service_id",   // replace with your EmailJS Service ID
        "your_template_id",  // replace with your EmailJS Template ID
        form.current,
        "your_public_key"    // replace with your EmailJS Public Key
      )
      .then(
        () => {
          setStatus("✅ Message Sent Successfully!");
          form.current.reset();
        },
        (error) => {
          setStatus("❌ Failed to send. Try again later.");
          console.error(error.text);
        }
      );
  };

  return (
    <div className="contact-portfolio">
      <h1>📬 Get in Touch</h1>
      <p>Let’s build something amazing together 🚀</p>

      <form ref={form} onSubmit={sendEmail} className="contact-card">
        <input type="text" name="user_name" placeholder="👤 Your Name" required />
        <input type="email" name="user_email" placeholder="📧 Your Email" required />
        <textarea name="message" placeholder="💬 Your Message" required></textarea>
        <button type="submit" className="portfolio-btn">Send Message</button>
      </form>

      {status && (
        <p
          className={`status ${
            status.includes("✅")
              ? "success"
              : status.includes("❌")
              ? "error"
              : "sending"
          }`}
        >
          {status}
        </p>
      )}
    </div>
  );
}

export default Contact;
