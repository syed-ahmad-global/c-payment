import React from 'react';
import Hero from "../components/heroStatus/Hero.jsx";
import GraphArea from "../components/graphArea/GraphArea.jsx";
import logo from "../assets/images/logo/logo.svg";

const PlatformStatusPage = () => {
    const handleSubscribeClick = () => {
        console.log("Subscribed to updates!");
    };
    return (
        <div>
            <Hero
                logoSrc={logo}
                title="Platform Status"
                subtitle="Welcome to c-payment's status page."
                buttonText="Subscribe to updates"
                onButtonClick={handleSubscribeClick}
            />
            <GraphArea/>
        </div>
    );
};

export default PlatformStatusPage;