import React, { useState } from "react";
import "./servicesArea.css";

import illustration from "../../assets/images/imgs/illustration_1.png";
import elementImg from "../../assets/images/elements/element_2.svg";

const ServicesArea = () => {
  const [activeFAQ, setActiveFAQ] = useState(null);

  const toggleFAQ = (index) => {
    setActiveFAQ((prev) => (prev === index ? null : index));
  };

  const faqData = [
    {
      title: "Top Privacy",
      content:
        "You and your community can stay anonymous — as intended in crypto. Experience instant onboarding for crypto payments and add fiat optionally with a simple KYB.",
    },
    {
      title: "24/7 Support",
      content:
        "Sed rutrum sed turpis sed gravida. Donec vestibulum placerat pharetra. Suspendisse ut nulla et mi sagittis gravida.",
    },
    {
      title: "Full Funds Control",
      content:
        "Sed rutrum sed turpis sed gravida. Donec vestibulum placerat pharetra. Suspendisse ut nulla et mi sagittis gravida.",
    },
  ];

  return (
    <div className="services-area mb--100 mb_sm--50">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-6">
            <div className="section-wrapper">
              <div className="section-title-wrapper">
                <h2 className="title">
                  Seize the future of <span>Payments</span>
                </h2>
                <p className="stitle">
                  Empower your business with our cutting-edge cryptocurrency
                  payment gateway.
                </p>
              </div>
              <div className="services-faq-wrapper">
                <div className="services-faq-container">
                  {faqData.map((faq, index) => (
                    <div
                      key={index}
                      className={`col-sm-12 services-faq-block ${
                        activeFAQ === index ? "active" : ""
                      }`}
                    >
                      <h4
                        className={`services-faq-title ${
                          activeFAQ === index ? "active" : ""
                        }`}
                        onClick={() => toggleFAQ(index)}
                      >
                        {faq.title}
                      </h4>
                      {activeFAQ === index && (
                        <div className="services-faq-content">
                          <p>{faq.content}</p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
              <a className="btn btn-primary" href="#">
                Start Integration
              </a>
            </div>
          </div>
          <div className="col-lg-6 mt-lg-0 mt-5">
            <img
              src={illustration}
              className="img-fluid d-flex mx-auto ms-lg-auto me-lg-0"
              alt="illustration"
              draggable="false"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServicesArea;
