// src/Pages/ServiceDetail.js
import React from "react";
import "../styles/ServiceDetail.css";
import img1 from "../Assets/Images/img1.png"; // Correct path to your image
const ServiceDetail = () => {
  return (
    <div className="service-detail-container">
      <div className="service-text">
        <p className="seo-text">Proven Organic SEO</p>
        <p className="service-title">Medical Billing Service</p>
        <p className="service-detail">detail provided here</p>
        <p className="service-info">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean
          commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus
          et magnis dis parturient montes, nascetur ridiculus mus. Donec quam
          felis, ultricies nec, pellentesque eu, pretium quis, sem. Nullo
          consequat massa quis enim.
        </p>
        <h3 className="service-analysis">Some%</h3>
        <p className="service-analysis-description">
          analysis from the data will be mentioned here
        </p>
      </div>
      <div className="service-image">
        <img src={img1} alt="Service" /> {/* Use imported image */}
      </div>
    </div>
  );
};
export default ServiceDetail;
