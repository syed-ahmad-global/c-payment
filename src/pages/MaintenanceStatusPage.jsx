import React from 'react';
import Hero from "../components/heroStatus/Hero.jsx"
import logo from "../assets/images/logo/logo.svg";
import MaintenanceStatus from "../components/maintenanceStatus/MaintenanceStatus.jsx";

const MaintenanceStatusPage = () => {
    const handleSubscribeClick = () => {
        console.log("Subscribed to updates!");
    };
    return (
        <div>

            <Hero
                logoSrc={logo}
                title="Maintenance Status"
                subtitle="Welcome to c-payment's status page."
                buttonText="Subscribe to updates"
                onButtonClick={handleSubscribeClick}
            />
            <MaintenanceStatus/>


        </div>
    );
};

export default MaintenanceStatusPage;