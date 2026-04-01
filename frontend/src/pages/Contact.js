import { useEffect, useRef, useState } from "react";
import "../styles/Contact.css";
import Contact3D from "../components/Contact3D";

function Contact() {
  const contentRef = useRef(null);

  // ---- NEW (for backend connection) ----
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    message: ""
  });

  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("Sending...");

    try {
      const res = await fetch("http://localhost:5000/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });

      const data = await res.json();

      if (data.success) {
        setStatus("Message sent successfully ✅");
        setForm({ name: "", email: "", company: "", message: "" });
      }
    } catch (error) {
      console.error(error);
      setStatus("Error sending message ❌");
    }
  };
  // --------------------------------------

  useEffect(() => {
    setTimeout(() => {
      if (contentRef.current) {
        contentRef.current.classList.add("show");
      }
    }, 300);
  }, []);

  return (
    <section className="contact-section">
      <Contact3D />

      <div className="contact-container fade-in" ref={contentRef}>
        {/* LEFT SIDE */}
        <div className="contact-info">
          <h1 className="contact-title">
            Let’s Build the Future Together.
          </h1>

          <p className="contact-subtext">
            We collaborate with visionaries, brands, and innovators to create
            digital experiences that leave a lasting impact.  
            Reach out — we’ll take it from there.
          </p>

          <div className="contact-details">
            <p className="contact-label">Email</p>
            <p className="contact-value">hello@siffrum.com</p>

            <p className="contact-label">Location</p>
            <p className="contact-value">Kashmir, India</p>

            <p className="contact-tagline">
              Based in Kashmir — building for the world.
            </p>
          </div>

          <p className="studio-tagline">Design. Build. Ship.</p>
        </div>

        {/* RIGHT SIDE — GLASS FORM (NOW CONNECTED TO BACKEND) */}
        <div className="contact-form-card glass">
          <h2>Send a Message</h2>

          <form className="contact-form" onSubmit={handleSubmit}>
            <input 
              type="text" 
              name="name"
              placeholder="Your Name" 
              required 
              value={form.name}
              onChange={handleChange}
            />

            <input 
              type="email" 
              name="email"
              placeholder="Your Email" 
              required 
              value={form.email}
              onChange={handleChange}
            />

            <input 
              type="text" 
              name="company"
              placeholder="Company (Optional)" 
              value={form.company}
              onChange={handleChange}
            />

            <textarea
              name="message"
              placeholder="Tell us about your idea or project"
              rows="5"
              required
              value={form.message}
              onChange={handleChange}
            ></textarea>

            <button className="submit-btn" type="submit">
              Send Message
            </button>
          </form>

          {/* Status message */}
          {status && (
            <p style={{ color: "white", marginTop: "10px" }}>
              {status}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}

export default Contact;
