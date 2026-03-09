import React from "react";
import "./EcoTechnology.css";

function EcoTechnology() {
  return (
    <section className="eco-section">
      <div className="eco-container">

        <div className="eco-left">
          <h2>Eco Technology Integration</h2>

          <h1 className="eco-number">$6.3M</h1>

          <h3>Most Cost-effective</h3>

          <p>
            Helped customers save millions in energy costs
            with affordable solar solutions.
          </p>
        </div>

        <div className="eco-divider">
          <div className="circle"></div>
        </div>

        <div className="eco-right">
          <p className="eco-description">
            We integrate smart solar solutions with eco-friendly
            technology to boost efficiency, cut costs, and protect
            the environment.
          </p>

          <h1 className="eco-number">99K+</h1>

          <h3>Successfully Installation</h3>

          <p>
            Delivered reliable solar systems for homes and
            businesses across the country.
          </p>
        </div>

      </div>
    </section>
  );
}

export default EcoTechnology;