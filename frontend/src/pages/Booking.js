import { useEffect, useRef } from "react";
import "../styles/Booking.css";
import Booking3D from "../components/Booking3D";

function Booking() {
  const contentRef = useRef(null);

  // ✅ NEW — Notify backend when user opens booking page
  useEffect(() => {
    fetch("http://localhost:5000/api/booking/view", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        openedAt: new Date().toISOString()
      })
    }).catch(err => console.error("Booking view error:", err));
  }, []);

  useEffect(() => {
    setTimeout(() => {
      if (contentRef.current) {
        contentRef.current.classList.add("show");
      }
    }, 300);
  }, []);

  return (
    <section className="booking-section">
      <Booking3D />

      <div className="booking-content fade-in" ref={contentRef}>
        <div className="booking-header">
          <h1>Book a Call</h1>
          <p>
            Choose a convenient time to discuss your project, ideas,
            or collaboration opportunities.
          </p>
        </div>

        <div className="calendly-wrapper">
          <iframe
            src="https://calendly.com/nashrahjaan53/30min"
            width="100%"
            height="700"
            frameBorder="0"
            title="Calendly Booking"
          ></iframe>
        </div>
      </div>
    </section>
  );
}

export default Booking;
