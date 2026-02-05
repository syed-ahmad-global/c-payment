import React from 'react';
import Hero from "../components/heroReusable/Hero.jsx";
import ContactArea from "../components/contactArea/ContactArea.jsx";
import contactImage from "../assets/images/imgs/contact.png";


const ContactUsPage = () => {
    return (
        <div>
            <Hero
                breadcrumbs={[
                    { label: "Home", link: "/" },
                    { label: "Company" },
                    { label: "Contact us", active: true },
                ]}
                title="Contact us"
                subtitle=""
                imageSrc={contactImage}
                imageAlt="Woman with headset"
            />
            <ContactArea/>
        </div>
    );
};

export default ContactUsPage;