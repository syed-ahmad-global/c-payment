import React from 'react';
import Hero from "../components/heroStatus/Hero.jsx"
import logo from "../assets/images/logo/logo.svg";
import GraphApiStatus from "../components/graphApiStatus/GraphApiStatus.jsx";

const ApiServiceStatusPage = () => {
    const handleSubscribeClick = () => {
        console.log("Subscribed to updates!");
    };
    return (
        <>
            <Hero
                logoSrc={logo}
                title="API & Service Status"
                subtitle="Welcome to c-payment's status page."
                buttonText="Subscribe to updates"
                onButtonClick={handleSubscribeClick}
            />
            <GraphApiStatus/>
        </>
    );
};

export default ApiServiceStatusPage;