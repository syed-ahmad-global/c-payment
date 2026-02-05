import React from "react";
import "./payment.css";
import paymentImg from "../../assets/images/icons/payment.svg";
import element from "../../assets/images/elements/element_1.svg";

// PaymentPage features data
const paymentFeatures = [
    {
        id: 1,
        title: "300+ Cryptocurrencies",
        description:
            "Lorem ipsum dolor sit amet consectetur. Dapibus adipiscing fusce . Et mi pharetra morb.",
        icon: paymentImg,
        altText: "300+ Cryptocurrencies Icon",
    },
    {
        id: 2,
        title: "Auto Conversion",
        description:
            "Lorem ipsum dolor sit amet consectetur. Dapibus adipiscing fusce . Et mi pharetra morb.",
        icon: paymentImg,
        altText: "Auto Conversion Icon",
    },
    {
        id: 3,
        title: "Competitive Fee",
        description:
            "Lorem ipsum dolor sit amet consectetur. Dapibus adipiscing fusce . Et mi pharetra morb.",
        icon: paymentImg,
        altText: "Competitive Fee Icon",
    },
    {
        id: 4,
        title: "Instant PaymentPage Confirmation",
        description: "Lorem ipsum dolor sit amet consectetur. Dapibus ad.",
        icon: paymentImg,
        altText: "Instant PaymentPage Confirmation Icon",
    },
    {
        id: 5,
        title: "High Security Standards",
        description:
            "Lorem ipsum dolor sit amet consectetur. Dapibus adipiscing fusce . Et mi pharetra morb.",
        icon: paymentImg,
        altText: "High Security Standards Icon",
    },
    {
        id: 6,
        title: "API & Plugins for E-commerce",
        description: "Lorem ipsum dolor sit amet consectetur. Dapibus ad.",
        icon: paymentImg,
        altText: "API & Plugins for E-commerce Icon",
    },
];

// PaymentPage card component
const PaymentCard = ({title, description, icon, altText}) => (
    <div className="col-lg-4 col-md-6 mb-4">
        <div className="card">
            <div className="card-body">
                <img src={icon} alt={altText} draggable="false" className="card-icon"/>
                <h3 className="card-title">{title}</h3>
                <p className="card-text">{description}</p>
            </div>
            <div className="element">
                <img src={element} alt="Decorative Element" draggable="false" className="card-element"/>
            </div>
        </div>
    </div>
);

// PaymentPage component
const Payment = () => {
    return (
        <div className="payment-area bg-color-white pb--100 pb_sm--50">
            <div className="container">
                <div className="payment-area-item">
                    <div className="row">
                        <div className="col-lg-7 mx-auto">
                            <div className="section-title-wrapper">
                                <h2 className="title">
                                    What you will get from <span>cpayment</span>?
                                </h2>
                                <p className="stitle">
                                    Empower your business with our cutting-edge cryptocurrency
                                    payment gateway. Process transactions quickly and securely.
                                </p>
                            </div>
                        </div>
                    </div>
                    <div className="row">
                        {paymentFeatures.map((feature) => (
                            <PaymentCard
                                key={feature.id}
                                title={feature.title}
                                description={feature.description}
                                icon={feature.icon}
                                altText={feature.altText}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Payment;
