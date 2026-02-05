import React from 'react';
import Hero from "../components/heroConversionRate/Hero.jsx"
import FAQ from "../components/faq/FAQ.jsx";
import Newsletter from "../components/newsletter/Newsletter.jsx"
import ExchangeRate from "../components/exchangeRate/ExchangeRate.jsx";

const ConversionRateStatusPage = () => {
    return (
        <div>
            <Hero/>
            <ExchangeRate/>
            <FAQ/>
            <Newsletter/>
        </div>
    );
};

export default ConversionRateStatusPage;