import React from "react";
import "./trusted.css";

const TrustedSection = () => {
  const brands = [
    "g.print",
    "AOLmusic",
    "TRU-TEST",
    "PSEG",
    "Western Digital",
    "Master-G",
  ];

  return (
    <section className="trusted-section">
      <div className="trusted-container">

        <h2 className="trusted-title">
          Trusted for Quality and Performance
        </h2>

        <div className="brand-row">
          {brands.map((brand, index) => (
            <div className="brand-card" key={index}>
              {brand}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default TrustedSection;