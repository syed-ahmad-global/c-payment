import React from "react";
import "./hero.css";
import img from "../../assets/images/imgs/1.png";
import {Link} from "react-router-dom";

const Hero = () => {
    return (
        <div className="main-area bg-color-white pb--0">
            <div className="main-content-area pt--100 pt_md--50 pt_sm--50">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-7 col-md-10 col-12 mx-auto">
                            <div className="section-title-wrapper">
                                <h2 className="title">
                                    <span>Secure</span> and
                                    <span> Efficient</span> Cryptocurrency Payments
                                </h2>
                                <p className="stitle">
                                    Empower your business with our cutting-edge cryptocurrency
                                    payment gateway. Process transactions quickly and securely.
                                </p>
                                <Link className="btn btn-primary" to="/sign-up">Get Started</Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="main-img-area">
                <div className="container">
                    <div className="col mt-4">
                        <img src={img} className="img-fluid" alt="" draggable="false"/>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Hero;
