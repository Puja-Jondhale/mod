import React from "react";
import "./Process.css";

const ProcessSection = () => {
  return (
    <section className="process-section">
      <div className="process-header">
        <h1>Simple Process.<br />Maximum Efficiency.</h1>

        <p>
          We make switching to solar easy with a clear, hassle-free process
          designed to save you time, money, and energy.
        </p>

        <span className="scroll-text">Keep Scrolling to Explore →</span>
      </div>

      <div className="process-cards">

        {/* Card 1 */}
        <div className="card light">
          <h2>Free Consultation</h2>

          <p>
            Our experts assess your home or business energy needs, location,
            and budget to design a solar plan tailored just for you.
          </p>

          <div className="tags">
            <span>Expert Guidance</span>
            <span>Energy Audit</span>
          </div>
        </div>

        {/* Card 2 */}
        <div className="card dark">
          <h2>Custom Design</h2>

          <p>
            We create a smart solar system layout that maximizes efficiency
            and blends seamlessly with your property.
          </p>

          <div className="tags">
            <span>Smart Layout</span>
            <span>High Efficiency</span>
          </div>
        </div>

        {/* Card 3 */}
        <div className="card light">
          <h2>Professional Installation</h2>

          <p>
            Certified technicians install your solar panels quickly while
            ensuring top-quality performance from day one.
          </p>

          <div className="tags">
            <span>Hassle-Free Setup</span>
            <span>Certified Experts</span>
          </div>
        </div>

      </div>
    </section>
  );
};

export default ProcessSection;