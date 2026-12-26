// src/Pages/Services.js
import React from "react";
import "../styles/Services.css";
import ServiceDetail from "../components/ServiceDetail";
import PricingPlan from "../components/PricingPlan";
import ServiceHighlight from "../components/ServiceHighlight";
import BackgroundDesign from "../components/BackgroundDesign";

export default function Services() {
  return (
    <div className="services-container">
      <p className="services-title">Our Services</p>
      <h1 className="services-subtitle">
        Save Time Managing Your Bills With{" "}
        <span className="highlighted-text">Our Best Services</span>
      </h1>
      <ServiceDetail />
      <PricingPlan />
      <ServiceHighlight />
      <BackgroundDesign />
    </div>
  );
}
