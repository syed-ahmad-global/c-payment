import React from 'react';
import "./meetOurTeam.css"

import teamOneImg from "../../assets/images/team/1.png"
import teamTwoImg from "../../assets/images/team/2.png"
import teamThreeImg from "../../assets/images/team/3.png"

import linkedinIcon from "../../assets/images/icons/linkedin.svg"
import twitterIcon from "../../assets/images/icons/twitter.svg"

const MeetOurTeam = () => {
    return (
        <>
            <div className="team-area bg-color-white pb--100 pt_sm--50 pb_sm--50">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-12">
                            <div className="team-title-wrapper">
                                <h2 className="title">Meet with <span>Our Team</span></h2>
                            </div>
                        </div>
                    </div>
                    <div className="row">
                        {/*Team Member 1 -->*/}
                        <div className="col-lg-4 col-md-6">
                            <div className="team-card">
                                <div className="card-body">
                                    <img src={teamOneImg} className="team-img" alt="Jackson Joe" draggable="false"/>
                                    <div className="card-content">
                                        <h5>Jackson Joe</h5>
                                        <p>Co-Founder & Chief Executive Officer</p>
                                        <div className="social-icons">
                                            <a
                                                href="https://twitter.com/"
                                                target="_blank"
                                            >
                                                <img src={linkedinIcon}
                                                     alt="linkedinIcon"
                                                     draggable="false"/>

                                            </a>
                                            <a
                                                href="https://www.linkedin.com/"
                                                target="_blank"
                                            >
                                                <img
                                                    src={twitterIcon}
                                                    alt="twitterIcon"
                                                    draggable="false"/>
                                            </a>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        {/*Team Member 2 -->*/}
                        <div className="col-lg-4 col-md-6">
                            <div className="team-card">
                                <div className="card-body">
                                    <img src={teamTwoImg} className="team-img" alt="Emelie Horry" draggable="false"/>
                                    <div className="card-content">
                                        <h5>Emelie Horry</h5>
                                        <p>Chief Financial Officer</p>
                                        <div className="social-icons">
                                            <a
                                                href="https://twitter.com/"
                                                target="_blank"
                                            >
                                                <img src={linkedinIcon}
                                                     alt="linkedinIcon"
                                                     draggable="false"/>
                                            </a>
                                            <a
                                                href="https://www.linkedin.com/"
                                                target="_blank"
                                            >
                                                <img
                                                    src={twitterIcon}
                                                    alt="twitterIcon"
                                                    draggable="false"/>
                                            </a>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        {/*Team Member 3 -->*/}
                        <div className="col-lg-4 col-md-6">
                            <div className="team-card">
                                <div className="card-body">
                                    <img src={teamThreeImg} className="team-img" alt="Harry Jon" draggable="false"/>
                                    <div className="card-content">
                                        <h5>Harry Jon</h5>
                                        <p>Engineering</p>
                                        <div className="social-icons">
                                            <a
                                                href="https://twitter.com/"
                                                target="_blank"
                                            >
                                                <img src={linkedinIcon}
                                                     alt="linkedinIcon"
                                                     draggable="false"/>
                                            </a>
                                            <a
                                                href="https://www.linkedin.com/"
                                                target="_blank"
                                            >
                                                <img
                                                    src={twitterIcon}
                                                    alt="twitterIcon"
                                                    draggable="false"/>
                                            </a>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default MeetOurTeam;