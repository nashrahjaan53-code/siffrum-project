import React from "react";
import "./FooterEffects.css";

const FooterEffects = () => {
  return (
    <div className="gateway-effects">
      <div className="stars">
        {/* Regular stars */}
        {Array.from({ length: 30 }).map((_, i) => (
          <span key={i}></span>
        ))}
        
        {/* Shooting stars (optional) */}
        <div className="shooting-star" style={{ top: '20%', animationDelay: '0s' }}></div>
        <div className="shooting-star" style={{ top: '50%', animationDelay: '2s' }}></div>
        <div className="shooting-star" style={{ top: '80%', animationDelay: '4s' }}></div>
      </div>
    </div>
  );
};

export default FooterEffects;