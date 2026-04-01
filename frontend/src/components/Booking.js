import React, { useEffect } from 'react';
import '../styles/booking.css';

function Booking() {
  // ⚠️ IMPORTANT: Replace with YOUR actual Calendly URL
  const calendlyUrl = "https://calendly.com/YOUR-USERNAME/30min";
  
  // Load Calendly script
  useEffect(() => {
    const existingScript = document.querySelector('script[src*="calendly.com"]');
    
    if (!existingScript) {
      const script = document.createElement('script');
      script.src = 'https://assets.calendly.com/assets/external/widget.js';
      script.async = true;
      document.body.appendChild(script);
    }
  }, []);

  return (
    <div className="booking-container">
      <h1>Book a Meeting</h1>
      <p>Select a time that works for you</p>
      
      {/* Calendly Inline Widget */}
      <div 
        className="calendly-inline-widget"
        data-url={calendlyUrl}
        style={{ 
          minWidth: '320px', 
          height: '700px',
          borderRadius: '10px',
          overflow: 'hidden'
        }}
      ></div>
      
      <div className="booking-info">
        <h3>Need help?</h3>
        <p>Contact: support@example.com</p>
      </div>
    </div>
  );
}

export default Booking;