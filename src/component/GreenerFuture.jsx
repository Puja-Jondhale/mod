import React from "react";
import "./GreenerFuture.css";

function GreenerFuture() {
  return (
    <div className="future-section">

      <div className="future-left">
        <img
          src="https://cdn-icons-png.flaticon.com/512/809/809957.png"
          alt="solar"
        />
      </div>

      <div className="future-content">
        <h1>
          Ready to Embrace <br />
          a Greener Future?
        </h1>

        <button className="future-btn">
          Explore our solar solution
        </button>
      </div>

      <div className="future-right">
        <img
          src="https://cdn-icons-png.flaticon.com/512/809/809957.png"
          alt="solar"
        />
      </div>

    </div>
  );
}

export default GreenerFuture;