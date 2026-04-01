import React from "react";
import "./SpaceStars.css";

const SpaceStars = () => {
  return (
    <div className="space-stars-container">
      <div className="starfield">
        {/* Small stars */}
        <div className="star small"></div>
        <div className="star small"></div>
        <div className="star small"></div>
        <div className="star small"></div>
        <div className="star small"></div>
        <div className="star small"></div>
        
        {/* Medium stars */}
        <div className="star medium"></div>
        <div className="star medium"></div>
        <div className="star medium"></div>
        <div className="star medium"></div>
        <div className="star medium"></div>
        <div className="star medium"></div>
        
        {/* Large stars */}
        <div className="star large"></div>
        <div className="star large"></div>
        <div className="star large"></div>
        <div className="star large"></div>
        <div className="star large"></div>
        <div className="star large"></div>
        
        {/* Special colored stars */}
        <div className="star special"></div>
        <div className="star special"></div>
        
        {/* Shooting stars */}
        <div className="shooting-star"></div>
        <div className="shooting-star"></div>
        <div className="shooting-star"></div>
      </div>
    </div>
  );
};

export default SpaceStars;