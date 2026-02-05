import React from 'react';
import Hero from "../components/hero3/Hero.jsx";
import Features from "../components/features/Features.jsx";
import Payment from "../components/payment/Payment.jsx";
import ServicesArea from "../components/servicesArea/ServicesArea.jsx";
import CryptoPayment from "../components/cryptoPayment/CryptoPayment.jsx";
import CryptoCurrency from "../components/cryptoCurrency/CryptoCurrency.jsx";
import FAQ from "../components/faq/FAQ.jsx";
import Newsletter from "../components/newsletter/Newsletter.jsx";

const IndexPage2 = () => {
    return (
        <>
            <Hero />
            <Features />
            <Payment />
            <ServicesArea />
            <CryptoPayment />
            <CryptoCurrency />
            <FAQ />
            <Newsletter />
        </>
    );
};

export default IndexPage2;