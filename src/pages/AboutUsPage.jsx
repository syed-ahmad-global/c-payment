import React from 'react';
import Hero from "../components/heroReusable/Hero.jsx";
import AboutArea from "../components/aboutArea/AboutArea.jsx";
import MeetOurTeam from "../components/meetOurTeam/MeetOurTeam.jsx";
import aboutImage from "../assets/images/imgs/contact.png";

const AboutUsPage = () => {
    return (
        <>
            <Hero
                breadcrumbs={[
                    { label: "Home", link: "/" },
                    { label: "Company" },
                    { label: "About us", active: true },
                ]}
                title={<>Know about our <span>Company</span></>}
                subtitle=""
                imageSrc={aboutImage}
                imageAlt="Woman with headset"
            />
            <AboutArea/>
            <MeetOurTeam/>
        </>
    );
};

export default AboutUsPage;