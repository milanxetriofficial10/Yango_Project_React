import React from "react";
import "./css/HeroSlider.css";

const HeroSlider = () => {
  return (
    <section className="hero-slider">
      {/* Background Image */}
      <div className="hero-image">
        <img src="https://avatars.mds.yandex.net/get-lpc/10116223/f0c6d782-e2fa-453b-b033-c8624921a46b/orig" alt="Hero Background" />
      </div>

      {/* Overlay content */}
      <div className="hero-content">
        <div className="hero-text">
          <h2>Your Journey, Your Way</h2>
          <h1>Fast, Safe & Reliable Rides</h1>
          <p>Experience seamless travel with our professional drivers and real-time tracking. Your comfort is our priority.</p>
          <div className="hero-buttons">
            <button className="btn primary-btn">Get the App</button>
            <button className="btn secondary-btn">Learn More</button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSlider;
