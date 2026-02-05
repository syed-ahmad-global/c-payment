import React from "react";
import "./newsletter.css";
import { Link  } from "react-router-dom";

const Newsletter = () => {
  return (
    <div className="newslatter-area bg-color-white pb--100 pb_sm--50">
      <div className="container">
        <div className="newslatter-area-item">
          <div className="row">
            <div className="d-lg-flex align-items-center justify-content-between">
              <div className="section-title-wrapper">
                <h2 className="title">Get Started Now!</h2>
                <p className="stitle">
                  Revolutionize your business with effortless crypto payments.
                </p>
              </div>
              <div className="section-btn-wrapper mt-lg-0 mt-4">
                <Link className="btn newslatter-btn">Get Started Now</Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Newsletter;
