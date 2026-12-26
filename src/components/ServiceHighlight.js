// src/components/ServiceHighlight.js
import React from "react";
import "../styles/ServiceHighlight.css";

export default function ServiceHighlight() {
  return (
    <div className="highlight-container">
      <h3 className="highlight-title">Our Specialties</h3>
      <h1 className="highlight-description">
        Medivo specializes in providing{" "}
        <span className="highlighted-service">
          comprehensive{" "}
          <span className="line-break">medical billing services</span>
        </span>
      </h1>
    </div>
  );
}
