import React, {useState} from "react";
// import "./FAQ.css";

const FAQ = () => {
    const [activeFAQ, setActiveFAQ] = useState(null); // State to track active FAQ

    const toggleFAQ = (index) => {
        setActiveFAQ((prev) => (prev === index ? null : index)); // Toggle the active FAQ
    };

    const faqData = [
        {
            question: "1. What cryptocurrencies does your payment gateway support?",
            answer:
                "Our payment gateway supports a wide range of cryptocurrencies, including Bitcoin, Ethereum, Litecoin, and many others. You can find a complete list of supported cryptocurrencies on our website. We are constantly adding new cryptocurrencies to our platform to meet the evolving needs of our merchants and customers.",
        },
        {
            question: "2. How secure is your payment gateway?",
            answer:
                "Our payment gateway employs advanced encryption and security protocols to ensure that all transactions are safe and secure. We also perform regular security audits and updates to protect against potential threats.",
        },
        {
            question:
                "3. Can I integrate your payment gateway with my existing website?",
            answer:
                "Yes, our payment gateway is designed to integrate seamlessly with most major e-commerce platforms and custom-built websites. Our team provides full documentation and support for integration.",
        },
        {
            question: "4. What fees are associated with using your payment gateway?",
            answer:
                "Our fees are competitive and transparent. They vary depending on the volume of transactions and specific services required. Please contact our sales team for detailed pricing information.",
        },
    ];

    return (
        <div className="main-content">
            <div className="page-content bg-light min-vh-100">
                <div className="faq-area mb--100 mb_sm--50">
                    <div className="container-fluid">
                        <div className="row align-items-center">
                            <div className="col-12">
                                <div className="faq-section-wrapper">
                                    <div className="faq-title-wrapper">
                                        <h2 className="fs-24 fw-bold text-start">
                                            Frequently Asked Questions <span>(FAQs)</span>
                                        </h2>
                                    </div>
                                    <div className="faq-wrapper">
                                        <div className="faq-container">
                                            {faqData.map((faq, index) => (
                                                <div
                                                    key={index}
                                                    className={`faq-block ${
                                                        activeFAQ === index ? "active" : ""
                                                    }`}
                                                >
                                                    <h4
                                                        className={`faq-title ${
                                                            activeFAQ === index ? "active" : ""
                                                        }`}
                                                        onClick={() => toggleFAQ(index)}
                                                    >
                                                        {faq.question}
                                                    </h4>
                                                    <div
                                                        className="faq-content"
                                                        style={{
                                                            display: activeFAQ === index ? "block" : "none",
                                                        }}
                                                    >
                                                        <p>{faq.answer}</p>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default FAQ;
