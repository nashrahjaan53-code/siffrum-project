import React, { useState } from 'react';

function BookNowButton() {
  const [showModal, setShowModal] = useState(false);
  
  // Your Calendly URL
  const calendlyUrl = "https://calendly.com/YOUR-USERNAME/30min";
  
  // Open Calendly in popup
  const openCalendlyPopup = () => {
    if (window.Calendly) {
      window.Calendly.initPopupWidget({ url: calendlyUrl });
    } else {
      const script = document.createElement('script');
      script.src = 'https://assets.calendly.com/assets/external/widget.js';
      script.async = true;
      script.onload = () => {
        window.Calendly.initPopupWidget({ url: calendlyUrl });
      };
      document.body.appendChild(script);
    }
  };

  return (
    <>
      {/* Simple Book Now Button */}
      <button 
        onClick={openCalendlyPopup}
        style={{
          backgroundColor: '#007bff',
          color: 'white',
          border: 'none',
          padding: '12px 24px',
          borderRadius: '6px',
          fontSize: '16px',
          fontWeight: 'bold',
          cursor: 'pointer',
          transition: 'all 0.3s ease'
        }}
        onMouseOver={(e) => {
          e.target.style.backgroundColor = '#0056b3';
          e.target.style.transform = 'translateY(-2px)';
        }}
        onMouseOut={(e) => {
          e.target.style.backgroundColor = '#007bff';
          e.target.style.transform = 'translateY(0)';
        }}
      >
        BOOK NOW
      </button>
    </>
  );
}

export default BookNowButton;