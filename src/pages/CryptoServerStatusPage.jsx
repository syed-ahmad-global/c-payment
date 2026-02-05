import React from 'react';
import Hero from "../components/heroReusable/Hero.jsx"
import FAQ from "../components/faq/FAQ.jsx";
import Newsletter from "../components/newsletter/Newsletter.jsx";
import ServerStatus from "../components/serverStatus/ServerStatus.jsx";
import serverStatusImage from "../assets/images/imgs/server-status.png";


const CryptoServerStatusPage = () => {
    return (
        <>
            <Hero
                breadcrumbs={[
                    { label: "Home", link: "/" },
                    { label: "System Status" },
                    { label: "Cryptocurrency Server Status", active: true },
                ]}
                title={<><span>Cryptocurrency</span> Server Status</>}
                subtitle="Cryptocurrency converter is a tool that you can use to easily convert one currency into another. Use our online crypto calculator for quick and efficient conversion between various cryptocurrencies."
                imageSrc={serverStatusImage}
                imageAlt="Man on server illustration"
            />
            <ServerStatus/>
            <FAQ/>
            <Newsletter/>
        </>
    );
};

export default CryptoServerStatusPage;