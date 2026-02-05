import React from 'react';
import {Link, useLocation} from 'react-router-dom';
import "./sideBar.css"

import logoSm from "../../assets/images/logo-sm.svg"
import logoDark from "../../assets/images/logo-dark.svg"
import logoLight from "../../assets/images/logo-light.svg"
import avatar from "../../assets/images/users/avatar-1.jpg"

const SideBar = () => {
    const location = useLocation();
    const isActive = (paths) => Array.isArray(paths)
        ? paths.includes(location.pathname)
        : location.pathname === paths;


    return (
        <div className="app-menu navbar-menu">
            {/*LOGO */}
            <div className="navbar-brand-box">
                {/*Dark Logo*/}
                <Link to="index-admin" className="logo logo-dark">
                    <span className="logo-sm">
                        <img src={logoSm} alt="logo" height="33"/>
                    </span>
                    <span className="logo-lg">
                        <img src={logoDark} alt="logo" height="57"/>
                    </span>
                </Link>
                {/*Light Logo*/}
                <Link to="index-admin" className="logo logo-light">
                    <span className="logo-sm">
                        <img src={logoSm} alt="logo" height="33"/>
                    </span>
                    <span className="logo-lg">
                        <img src={logoLight} alt="logo" height="57"/>
                    </span>
                </Link>
                <button type="button" className="btn btn-sm p-0 fs-20 header-item float-end btn-vertical-sm-hover"
                        id="vertical-hover">
                    <i className="ri-record-circle-line"></i>
                </button>
            </div>
            <div id="scrollbar">
                <div className="container-fluid">
                    <div id="two-column-menu">
                    </div>
                    <ul className="navbar-nav nav flex-grow-1" id="navbar-nav">
                        {/*<li className="nav-item">*/}
                        {/*    <a className="nav-link menu-link" href="index.html">*/}
                        {/*        <i className="bx bx-tachometer"></i>*/}
                        {/*        <span data-key="t-dashboards">Dashboards</span>*/}
                        {/*    </a>*/}
                        {/*</li>*/}
                        <li className="nav-item">
                            <Link
                                className={`nav-link menu-link ${isActive(["/index-admin", "/index-admin-2"]) ? "active" : ""}`}
                                to="#sidebarDashboards" data-bs-toggle="collapse"
                                role="button" aria-expanded="false" aria-controls="sidebarDashboards"
                            >
                                <i className="bx bx-tachometer"></i>
                                <span data-key="t-dashboards">Dashboards</span>
                            </Link>
                            <div className="collapse menu-dropdown" id="sidebarDashboards">
                                <ul className="nav nav-sm flex-column">
                                    <li className="nav-item">
                                        <Link to="index-admin"
                                              className={`nav-link ${isActive("/index-admin") ? "active" : ""}`}
                                              data-key="t-index">
                                            Index
                                        </Link>
                                    </li>
                                    <li className="nav-item">
                                        <Link to="index-admin-2"
                                              className={`nav-link ${isActive("/index-admin-2") ? "active" : ""}`}
                                              data-key="t-index-2">
                                            Index 2
                                        </Link>
                                    </li>
                                </ul>
                            </div>
                        </li>
                        <li className="nav-item">
                            <Link
                                className={`nav-link menu-link ${isActive(["/overview", "/refund"]) ? "active" : ""}`}
                                to="#sidebarTransaction" data-bs-toggle="collapse"
                                role="button" aria-expanded="false" aria-controls="sidebarTransaction"
                            >
                                <i className="bx bx-receipt"></i>
                                <span data-key="t-transaction">Transaction</span>
                            </Link>
                            <div className="collapse menu-dropdown" id="sidebarTransaction">
                                <ul className="nav nav-sm flex-column">
                                    <li className="nav-item">
                                        <Link to="overview"
                                              className={`nav-link ${isActive("/overview") ? "active" : ""}`}
                                              data-key="t-overview">
                                            Overview
                                        </Link>
                                    </li>
                                    <li className="nav-item">
                                        <Link to="refund" className={`nav-link ${isActive("/refund") ? "active" : ""}`}
                                              data-key="t-refund-details">
                                            Refund Details
                                        </Link>
                                    </li>
                                </ul>
                            </div>
                        </li>

                        <li className="nav-item">
                            <Link className={`nav-link menu-link ${isActive("/payment") ? "active" : ""}`}
                                  to="payment">
                                <i className="bx bx-credit-card"></i>
                                <span data-key="t-payment">Payment</span>
                            </Link>
                        </li>
                        <li className="nav-item">
                            <Link className={`nav-link menu-link ${isActive("/wallet-integration") ? "active" : ""}`}
                                  to="wallet-integration">
                                <i className="bx bx-wallet-alt"></i>
                                <span data-key="t-wallet-integration">Wallet Integration</span>
                            </Link>
                        </li>
                        <li className="nav-item">
                            <Link className={`nav-link menu-link ${isActive("/withdrawal") ? "active" : ""}`}
                                  to="withdrawal">
                                <i className="bx bx-credit-card"></i>
                                <span data-key="t-withdrawal">Withdrawal</span>
                            </Link>
                        </li>
                        <li className="nav-item">
                            <Link className={`nav-link menu-link ${isActive("/reports") ? "active" : ""}`}
                                  to="reports">
                                <i className="bx bx-file"></i>
                                <span data-key="t-reports">Reports</span>
                            </Link>
                        </li>
                        <li className="nav-item">
                            <Link
                                className={`nav-link menu-link ${isActive(["/information-setting", "/password-setting", "/2fa-setting", "/payment-setting", "/security-setting", "/notification-setting", "/api-plugin-setting"]) ? "active" : ""}`}
                                to="#sidebarSettings" data-bs-toggle="collapse"
                                role="button" aria-expanded="false" aria-controls="sidebarSettings">
                                <i className="ri ri-settings-3-line"></i>
                                <span data-key="t-settings">Settings</span>
                            </Link>
                            <div className="collapse menu-dropdown" id="sidebarSettings">
                                <ul className="nav nav-sm flex-column">
                                    <li className="nav-item">
                                        <Link to="information-setting"
                                              className={`nav-link ${isActive("/information-setting") ? "active" : ""}`}

                                              data-key="t-information-setting">
                                            Store Information
                                        </Link>
                                    </li>
                                    <li className="nav-item">
                                        <Link to="password-setting"
                                              className={`nav-link ${isActive("/password-setting") ? "active" : ""}`}

                                              data-key="t-password-setting">
                                            Password
                                        </Link>
                                    </li>
                                    <li className="nav-item">
                                        <Link to="2fa-setting"
                                              className={`nav-link ${isActive("/2fa-setting") ? "active" : ""}`}
                                              data-key="t-2fa-setting">
                                            2FA
                                        </Link>
                                    </li>
                                    <li className="nav-item">
                                        <Link to="payment-setting"
                                              className={`nav-link ${isActive("/payment-setting") ? "active" : ""}`}

                                              data-key="t-payment-setting">
                                            Payment
                                        </Link>
                                    </li>
                                    <li className="nav-item">
                                        <Link to="security-setting"
                                              className={`nav-link ${isActive("/security-setting") ? "active" : ""}`}

                                              data-key="t-security-setting">
                                            Security
                                        </Link>
                                    </li>
                                    <li className="nav-item">
                                        <Link to="notification-setting"
                                              className={`nav-link ${isActive("/notification-setting") ? "active" : ""}`}

                                              data-key="t-notification-setting">
                                            Notification
                                        </Link>
                                    </li>
                                    <li className="nav-item">
                                        <Link to="api-plugin-setting"
                                              className={`nav-link ${isActive("/api-plugin-setting") ? "active" : ""}`}

                                              data-key="t-api-plugin-setting">
                                            APIs and Plugins
                                        </Link>
                                    </li>
                                </ul>
                            </div>
                        </li>
                        <li className="nav-item">
                            <Link
                                className={`nav-link menu-link ${isActive(["/faq", "/feedback", "/feedback", "/submit-ticket", "/contact"]) ? "active" : ""}`}
                                to="#sidebarSupport" data-bs-toggle="collapse"
                                role="button"
                                aria-expanded="true" aria-controls="sidebarSupport">
                                <i className="las la-life-ring"></i>
                                <span data-key="t-support">Support</span>
                            </Link>
                            <div className="collapse menu-dropdown" id="sidebarSupport">
                                <ul className="nav nav-sm flex-column">
                                    <li className="nav-item">
                                        <Link to="faq"
                                              className={`nav-link ${isActive("/faq") ? "active" : ""}`}
                                              data-key="t-faq">
                                            FAQ’s
                                        </Link>
                                    </li>
                                    <li className="nav-item">
                                        <Link to="feedback"
                                              className={`nav-link ${isActive("/feedback") ? "active" : ""}`}
                                              data-key="t-feedback">
                                            Feedback
                                        </Link>
                                    </li>
                                    <li className="nav-item">
                                        <Link to="submit-ticket"
                                              className={`nav-link ${isActive("/submit-ticket") ? "active" : ""}`}
                                              data-key="t-submit-ticket">
                                            Submit Ticket
                                        </Link>
                                    </li>
                                    <li className="nav-item">
                                        <Link to="contact"
                                              className={`nav-link ${isActive("/contact") ? "active" : ""}`}
                                              data-key="t-contact-us">
                                            Contact Us
                                        </Link>
                                    </li>
                                </ul>
                            </div>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link menu-link" to="sign-in">
                                <i className="mdi mdi-logout"></i>
                                <span data-key="t-logout">Logout</span>
                            </Link>
                        </li>
                    </ul>
                </div>
                {/*Sidebar */}
            </div>
            <div className="sidebar-background"></div>
        </div>
    );
};

export default SideBar;