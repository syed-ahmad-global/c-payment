import React from 'react';
import {useLocation} from "react-router-dom";
import "./topBar.css"

import logoSm from "../../assets/images/logo-sm.svg"
import logoDark from "../../assets/images/logo-dark.svg"
import logoLight from "../../assets/images/logo-light.svg"
import avatar from "../../assets/images/users/avatar-1.jpg"

const TopBar = () => {
    const location = useLocation();

    // Map routes to corresponding titles
    const routeTitleMap = {
        "/index-admin": "Dashboard",
        "/index-admin-2": "Dashboard",
        "/overview": "Transaction",
        "/refund": "Transaction",
        "/payment": "Payment",
        "/wallet-integration": "Wallet Integration",
        "/withdrawal": "Withdrawal",
        "/reports": "Reports",
        "/information-setting": "Setting",
        "/password-setting": "Setting",
        "/2fa-setting": "Setting",
        "/payment-setting": "Setting",
        "/security-setting": "Setting",
        "/notification-setting": "Setting",
        "/api-plugin-setting": "Setting",
        "/faq": "Support",
        "/feedback": "Support",
        "/submit-ticket": "Support",
        "/contact": "Support",
        // Add other routes here if necessary
    };

    //  Get the current title from the route mapping
    const currentPageTitle = routeTitleMap[location.pathname] || "Dashboard";
    return (
        <header id="page-topbar">
            <div className="layout-width">
                <div className="navbar-header">
                    <div className="d-flex align-items-center">
                        {/*LOGO */}
                        <div className="navbar-brand-box horizontal-logo">
                            <a href="index.html" className="logo logo-dark">
                                <span className="logo-sm">
                                    <img src={logoSm} alt="logo" height="33" draggable="false"/>
                                </span>
                                <span className="logo-lg">
                                    <img src={logoDark} alt="logo" height="57" draggable="false"/>
                                </span>
                            </a>

                            <a href="index.html" className="logo logo-light">
                                <span className="logo-sm">
                                    <img src={logoSm} alt="logo" height="33" draggable="false"/>
                                </span>
                                <span className="logo-lg">
                                    <img src={logoLight} alt="logo" height="57" draggable="false"/>
                                </span>
                            </a>
                        </div>
                        <button type="button"
                                className="btn btn-sm px-3 fs-16 header-item vertical-menu-btn topnav-hamburger material-shadow-none"
                                id="topnav-hamburger-icon">
                            <span className="hamburger-icon">
                                <span></span>
                                <span></span>
                                <span></span>
                            </span>
                        </button>
                        <h1 className="fw-bold d-none d-md-block">
                            {currentPageTitle}
                        </h1>
                    </div>

                    <div className="d-flex align-items-center">
                        {/*App Search*/}
                        <form className="app-search d-none d-md-block">
                            <div className="position-relative">
                                <input type="text" className="form-control" placeholder="Search anything here..."
                                       autoComplete="off" id="search-options" value=""/>
                                <span className="mdi mdi-magnify search-widget-icon"></span>
                                <span className="mdi-close-circle search-widget-icon search-widget-icon-close d-none"
                                      id="search-close-options">
                                </span>
                            </div>
                        </form>

                        <div className="dropdown topbar-head-dropdown ms-3 header-item" id="notificationDropdown">
                            <button type="button"
                                    className="btn btn-icon btn-topbar material-shadow-none btn-ghost-secondary rounded-circle"
                                    id="page-header-notifications-dropdown" data-bs-toggle="dropdown"
                                    data-bs-auto-close="outside" aria-haspopup="true" aria-expanded="false">
                                <i className='bx bx-bell fs-22'></i>
                                <span
                                    className="position-absolute topbar-badge translate-middle badge rounded-circle bg-danger">
                                </span>
                            </button>
                            <div className="dropdown-menu dropdown-menu-xl dropdown-menu-end p-0"
                                 aria-labelledby="page-header-notifications-dropdown">

                                <div className="dropdown-head rounded-top">
                                    <div className="p-3">
                                        <div className="row align-items-center">
                                            <div className="col">
                                                <h6 className="m-0 fs-24 fw-bold text-dark">New Notifications</h6>
                                            </div>
                                            <div className="col-auto dropdown-tabs">
                                                <span className="btn btn-outline-secondary text-body fs-13">
                                                    All Mark read

                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div data-simplebar="" style={{maxheight: "300px"}}>
                                    <div
                                        className="text-reset notification-item d-block dropdown-item position-relative">
                                        <div className="d-flex">
                                            <div className="avatar-xs me-3 flex-shrink-0">
                                                <span
                                                    className="avatar-title bg-success-subtle text-success rounded-circle fs-24">
                                                    <i className="bx bx-check"></i>
                                                </span>
                                            </div>
                                            <div className="flex-grow-1">
                                                <a href="#!" className="stretched-link">
                                                    <h5 className="fw-semibold">Your Invoice has been sent.</h5>
                                                    <p className="mt-0 mb-2 lh-base">
                                                        Your Invoice Id: #86596 has been sent to the Wallet Address:
                                                        4567853********* successfully.
                                                    </p>
                                                </a>
                                                <p className="mb-0 fs-11 fw-medium text-uppercase text-muted">
                                                    <span>a day ago</span>
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                    <div
                                        className="text-reset notification-item d-block dropdown-item position-relative">
                                        <div className="d-flex">
                                            <div className="avatar-xs me-3 flex-shrink-0">
                                                <span
                                                    className="avatar-title bg-success-subtle text-success rounded-circle fs-24">
                                                    <i className="bx bx-check"></i>
                                                </span>
                                            </div>
                                            <div className="flex-grow-1">
                                                <a href="#!" className="stretched-link">
                                                    <h5 className="fw-semibold">Your Invoice has been sent.</h5>
                                                    <p className="mt-0 mb-2 lh-base">
                                                        Your Invoice Id: #86596 has been sent to the Wallet Address:
                                                        4567853********* successfully.
                                                    </p>
                                                </a>
                                                <p className="mb-0 fs-11 fw-medium text-uppercase text-muted">
                                                    <span>a day ago</span>
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                    <div
                                        className="text-reset notification-item d-block dropdown-item position-relative">
                                        <div className="d-flex">
                                            <div className="avatar-xs me-3 flex-shrink-0">
                                                <span
                                                    className="avatar-title bg-success-subtle text-success rounded-circle fs-24">
                                                    <i className="bx bx-check"></i>
                                                </span>
                                            </div>
                                            <div className="flex-grow-1">
                                                <a href="#!" className="stretched-link">
                                                    <h5 className="fw-semibold">Your Invoice has been sent.</h5>
                                                    <p className="mt-0 mb-2 lh-base">
                                                        Your Invoice Id: #86596 has been sent to the Wallet Address:
                                                        4567853********* successfully.
                                                    </p>
                                                </a>
                                                <p className="mb-0 fs-11 fw-medium text-uppercase text-muted">
                                                    <span>a day ago</span>
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                    <div
                                        className="text-reset notification-item d-block dropdown-item position-relative">
                                        <div className="d-flex">
                                            <div className="avatar-xs me-3 flex-shrink-0">
                                                <span
                                                    className="avatar-title bg-success-subtle text-success rounded-circle fs-24">
                                                    <i className="bx bx-check"></i>
                                                </span>
                                            </div>
                                            <div className="flex-grow-1">
                                                <a href="#!" className="stretched-link">
                                                    <h5 className="fw-semibold">Your Invoice has been sent.</h5>
                                                    <p className="mt-0 mb-2 lh-base">
                                                        Your Invoice Id: #86596 has been sent to the Wallet Address:
                                                        4567853********* successfully.
                                                    </p>
                                                </a>
                                                <p className="mb-0 fs-11 fw-medium text-uppercase text-muted">
                                                    <span>a day ago</span>
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                    <div
                                        className="text-reset notification-item d-block dropdown-item position-relative">
                                        <div className="d-flex">
                                            <div className="avatar-xs me-3 flex-shrink-0">
                                                <span
                                                    className="avatar-title bg-success-subtle text-success rounded-circle fs-24">
                                                    <i className="bx bx-check"></i>
                                                </span>
                                            </div>
                                            <div className="flex-grow-1">
                                                <a href="#!" className="stretched-link">
                                                    <h5 className="fw-semibold">Your Invoice has been sent.</h5>
                                                    <p className="mt-0 mb-2 lh-base">
                                                        Your Invoice Id: #86596 has been sent to the Wallet Address:
                                                        4567853********* successfully.
                                                    </p>
                                                </a>
                                                <p className="mb-0 fs-11 fw-medium text-uppercase text-muted">
                                                    <span>a day ago</span>
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="dropdown header-item topbar-user">
                            <button type="button" className="btn material-shadow-none" id="page-header-user-dropdown"
                                    data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                                <span className="d-flex align-items-center">
                                    <img className="rounded-circle header-profile-user"
                                         src={avatar} alt="Header Avatar"
                                         draggable="false"
                                    />
                                </span>
                            </button>
                            <div className="dropdown-menu dropdown-menu-end">
                                {/*item*/}
                                <h6 className="dropdown-header">Welcome Anna!</h6>
                                <a className="dropdown-item" href="pages-profile.html">
                                    <i className="mdi mdi-account-circle text-muted fs-16 align-middle me-1"></i>
                                    <span className="align-middle">Profile</span>
                                </a>
                                <a className="dropdown-item" href="pages-profile-settings.html">
                                    <i className="mdi mdi-cog-outline text-muted fs-16 align-middle me-1"></i>
                                    <span className="align-middle">Settings</span>
                                </a>
                                <a className="dropdown-item" href="auth-logout-basic.html">
                                    <i className="mdi mdi-logout text-muted fs-16 align-middle me-1"> </i>
                                    <span className="align-middle" data-key="t-logout">Logout</span>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default TopBar;