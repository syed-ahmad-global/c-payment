import React from "react";
import Hero from "../components/hero/Hero";
import Features from "../components/features/Features";
import Payment from "../components/payment/Payment";
import ServicesArea from "../components/servicesArea/ServicesArea";
import CryptoPayment from "../components/cryptoPayment/CryptoPayment";
import CryptoCurrency from "../components/cryptoCurrency/CryptoCurrency";
import FAQ from "../components/faq/FAQ";
import Newsletter from "../components/newsletter/Newsletter";

const IndexPage = () => {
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

export default IndexPage;
