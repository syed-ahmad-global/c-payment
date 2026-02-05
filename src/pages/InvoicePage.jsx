import React from 'react';
import FAQ from "../components/faq/FAQ.jsx";
import Newsletter from "../components/newsletter/Newsletter.jsx";
import Hero from "../components/heroReusable/Hero.jsx";
import Features from "../components/features/Features.jsx";
import InvoiceArea from "../components/invoiceArea/InvoiceArea.jsx";
import InvoiceStep from "../components/invoiceStep/InvoiceStep.jsx";
import illustration from "../assets/images/imgs/invoice.png";


const InvoicePage = () => {
    return (
        <div>
            <Hero
                breadcrumbs={[
                    { label: "Home", link: "/" },
                    { label: "Invoice", active: true },
                ]}
                title={<><span>Invoices</span> for Instant Payment</>}
                subtitle="Cryptocurrency converter is a tool that you can use to easily convert one currency into another. Use our online crypto calculator for quick and efficient conversion between various cryptocurrencies."
                imageSrc={illustration}
                imageAlt="Invoice illustration"
            />

            <Features />
            <InvoiceArea/>
            <InvoiceStep/>
            <FAQ />
            <Newsletter />
        </div>
    );
};

export default InvoicePage;