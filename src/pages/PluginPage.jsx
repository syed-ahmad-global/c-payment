import React from 'react';
import Features from "../components/features/Features.jsx";
import FAQ from "../components/faq/FAQ.jsx";
import Newsletter from "../components/newsletter/Newsletter.jsx";
import Hero from "../components/heroReusable/Hero.jsx";
import BrandArea from "../components/brandArea/BrandArea.jsx";
import illustration from "../assets/images/imgs/plugin.png";

const PluginPage = () => {
    return (
        <div>
            <Hero
                breadcrumbs={[
                    { label: "Home", link: "/" },
                    { label: "Plugin", active: true },
                ]}
                title={<>Become Part of <span>Crypto Ecommerce</span> World</>}
                subtitle="Cryptocurrency converter is a tool that you can use to easily convert one currency into another. Use our online crypto calculator for quick and efficient conversion between various cryptocurrencies."
                imageSrc={illustration}
                imageAlt="Woman with bags illustration"
            />

            <Features/>
            <BrandArea/>
            <FAQ/>
            <Newsletter/>
        </div>
    );
};

export default PluginPage;