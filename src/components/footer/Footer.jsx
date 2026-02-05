import React from "react";
import "./Footer.css";

import logoLight from "../../assets/images/logo/logo-light.svg";
import twitter from "../../assets/images/icons/twitter.svg";
import linkedin from "../../assets/images/icons/linkedin.svg";
import reddit from "../../assets/images/icons/reddit.svg";
import youtube from "../../assets/images/icons/youtube.svg";
import medium from "../../assets/images/icons/medium.svg";
import {Link} from "react-router-dom";

const Footer = () => {
    return (
        <footer className="footer-area footer-style-1 footer-dark">
            <div className="footer-top">
                <div className="container">
                    <div className="row">
                        <div className="col-md-3 col-sm-12">
                            <div className="footer-widget">
                                <div className="logo mb--20">
                                    <Link to="/">
                                        <img
                                            className="light-logo"
                                            src={logoLight}
                                            alt="Logo Light"
                                            draggable="false"
                                        />
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="footer-middle separator-top">
                <div className="container">
                    <div className="row justify-content-between">
                        <div className="col-lg-auto col-md-4">
                            <div className="footer-widget">
                                <h5 className="widget-title">Products</h5>
                                <div className="inner">
                                    <ul>
                                        <li>
                                            <Link to="invoice">Invoices</Link>
                                        </li>
                                        <li>
                                            <Link to="plugin">Plug-ins</Link>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>

                        <div className="col-lg-auto col-md-4">
                            <div className="footer-widget">
                                <h5 className="widget-title">System Status</h5>
                                <div className="inner">
                                    <ul>
                                        <li>
                                            <Link to="platform-status">Platform Uptime</Link>
                                        </li>
                                        <li>
                                            <Link to="maintenance-status">Maintenance Status</Link>
                                        </li>
                                        <li>
                                            <Link to="conversion-rate-status">
                                                Conversion Rate Updates
                                            </Link>
                                        </li>
                                        <li>
                                            <Link to="crypto-server-status">
                                                Cryptocurrency Server Status
                                            </Link>
                                        </li>
                                        <li>
                                            <Link to="api-service-status">API & Service Status</Link>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>

                        <div className="col-lg-auto col-md-4">
                            <div className="footer-widget">
                                <h5 className="widget-title">Support</h5>
                                <div className="inner">
                                    <ul>
                                        <li>
                                            <Link to="faq">FAQ</Link>
                                        </li>
                                        <li>
                                            <Link to="support">Contact support</Link>
                                        </li>
                                        <li>
                                            <Link to="help-center">HelpCenter</Link>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>

                        <div className="col-lg-auto col-md-4">
                            <div className="footer-widget">
                                <h5 className="widget-title">Legal</h5>
                                <div className="inner">
                                    <ul>
                                        <li>
                                            <Link to="/privacy-policy">Privacy Policy</Link>
                                        </li>
                                        <li>
                                            <Link to="/cookie-policy">Cookie Policy</Link>
                                        </li>
                                        <li>
                                            <Link to="/terms">Terms of Service</Link>
                                        </li>
                                        <li>
                                            <Link to="sqs">SQS</Link>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>

                        <div className="col-lg-auto col-md-4">
                            <div className="footer-widget">
                                <h5 className="widget-title">For developers</h5>
                                <div className="inner">
                                    <ul>
                                        <li>
                                            <Link to="api-docs">API docs</Link>
                                        </li>
                                        <li>
                                            <Link to="ipn-docs">IPN docs</Link>
                                        </li>
                                        <li>
                                            <Link to="api-sandbox">API Sandbox</Link>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>

                        <div className="col-lg-auto col-md-4">
                            <div className="footer-widget">
                                <h5 className="widget-title">Company</h5>
                                <div className="inner">
                                    <ul>
                                        <li>
                                            <Link to="about-us">About</Link>
                                        </li>
                                        <li>
                                            <Link to="contact-us">Contact us</Link>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="copyright-area copyright-default separator-top">
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-xl-6 col-md-6">
                            <div
                                className="copyright-left d-flex flex-wrap justify-content-md-start justify-content-center">
                                <ul className="quick-link">
                                    <li>
                                        ©{" "}
                                        <Link target="_blank" to="">
                                            c-payment
                                        </Link>{" "}
                                        - 2024
                                    </li>
                                </ul>
                            </div>
                        </div>
                        <div className="col-xl-6 col-md-6">
                            <div
                                className="copyright-right d-flex flex-wrap justify-content-md-end justify-content-center align-items-center">
                                <ul className="payment-icons-bottom quick-link">
                                    <li>
                                        <img src={twitter} alt="twitter" draggable="false"/>
                                    </li>
                                    <li>
                                        <img src={linkedin} alt="linkedin" draggable="false"/>
                                    </li>
                                    <li>
                                        <img src={reddit} alt="reddit" draggable="false"/>
                                    </li>
                                    <li>
                                        <img src={youtube} alt="youtube" draggable="false"/>
                                    </li>
                                    <li>
                                        <img src={medium} alt="medium" draggable="false"/>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
