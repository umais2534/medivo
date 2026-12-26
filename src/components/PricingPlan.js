import React from "react";
import "../styles/ServiceHighlight.css";
import "../styles/PricingPlan.css";
const PricingPlan = () => {
  return (
    <>
      <div className="services-section">
        <p className="pricing-text">Pricing</p>
        <h1 className="services-heading">
          Save Time Managing Your Bills <br />
          With <span className="highlight">Our Best Prices</span>
        </h1>
      </div>
      <div className="pricing-container">
        {/* Basic Plan Card */}
        <div className="pricing-card basic-plan">
          <div className="plan-title">Basic Plan</div>
          <div className="plan-price">
            <span className="dollar-sign">$</span>0
          </div>
          <div className="per-month">per month</div>

          <div className="plan-description">
            Joy horrible moreover man feelings own shy. Request norland neither
            mistake for yet. Between the for morning assured.
          </div>
          <hr className="divider" />
          <ul className="features">
            <li className="feature available">✔ Customer Support</li>
            <li className="feature available">✔ Free User Account</li>
            <li className="feature unavailable">✖ Monthly Report</li>
            <li className="feature unavailable">✖ Multiple Devices</li>
          </ul>
          <button className="plan-button basic-button">Join for free</button>
        </div>

        {/* Premium Plan Card */}
        <div className="pricing-card premium-plan">
          <div className="plan-title">Premium Plan</div>
          <div className="plan-price">
            <span className="dollar-sign">$</span>49
          </div>
          <div className="per-month1">per month</div>
          <div className="plan-description">
            Joy horrible moreover man feelings own shy. Request norland neither
            mistake for yet. Between the for morning assured.
          </div>
          <hr className="divider" />
          <ul className="features">
            <li className="feature available1">✔ Customer Support</li>
            <li className="feature available1">✔ Free User Account</li>
            <li className="feature available1">✔ Monthly Report</li>
            <li className="feature available1">✔ Multiple Devices</li>
          </ul>
          <button className="plan-button premium-button">
            Get the premium
          </button>
        </div>
      </div>
    </>
  );
};

export default PricingPlan;
