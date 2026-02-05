import React from 'react';
import "./hero.css"

import img from "../../assets/images/imgs/2.png";
import {Link} from "react-router-dom";

const Hero = () => {
    return (
        <div className="main-area-3 bg-color-white pb--0 style-3">
            <div className="main-content-area-3 pt--100 pt_md--50 pt_sm--50">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-4 col-md-10 mx-auto">
                            <div className="section-title-wrapper text-lg-start text-center">
                                <h2 className="title"><span>Secure</span> and <span>Efficient</span> Cryptocurrency
                                    Payments</h2>
                                <p className="stitle">
                                    Empower your business with our cutting-edge cryptocurrency payment gateway.
                                    Process transactions quickly and securely.
                                </p>
                                <Link className="btn btn-primary" to="/sign-up">Get Started</Link>
                            </div>
                        </div>
                        <div className="col-lg-8 mt-lg-0 mt-5">
                            <div className="left">
                                <img src={img} className="img-fluid" alt="" draggable="false"/>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Hero;