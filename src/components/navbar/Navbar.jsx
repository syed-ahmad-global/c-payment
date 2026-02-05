import React from "react";
import { Link, NavLink } from "react-router-dom";
import "./navbar.css";
import logo from "../../assets/images/logo/logo.svg";

const Navbar = () => {
  return (
      <nav className="navbar navbar-expand-lg navbar-light">
        <div className="container">
          <Link className="navbar-brand" to="/">
            <img src={logo} alt="c-payment-logo" draggable="false" />
          </Link>
          <button
              className="navbar-toggler"
              type="button"
              data-bs-toggle="offcanvas"
              data-bs-target="#offcanvasNavbar-expand-lg-1"
              aria-controls="offcanvasNavbar-expand-lg-1"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div
              className="offcanvas offcanvas-end offcanvas-light"
              data-bs-hideresize="true"
              tabIndex="-1"
              id="offcanvasNavbar-expand-lg-1"
              aria-labelledby="offcanvasNavbar-expand-lg-1Label"
          >
            <div className="offcanvas-header">
              <Link className="navbar-brand" to="/">
                <img src={logo} alt="c-payment-logo" draggable="false" />
              </Link>
              <button
                  type="button"
                  className="btn-close btn-close-white text-reset"
                  data-bs-dismiss="offcanvas"
                  aria-label="Close"
              ></button>
            </div>
            <div className="offcanvas-body">
              <ul className="navbar-nav justify-content-center mx-auto align-items-lg-center">
                <li className="nav-item dropdown">
                  <NavLink
                      className="nav-link dropdown-toggle"
                      to="#"
                      id="navbarDropdown"
                      role="button"
                      data-bs-toggle="dropdown"
                      aria-expanded="false"
                  >
                    Home
                  </NavLink>
                  <ul className="dropdown-menu" aria-labelledby="navbarDropdown">
                    <li>
                      <Link className="dropdown-item" to="/">
                        Index 1
                      </Link>
                    </li>
                    <li>
                      <Link className="dropdown-item" to="/index-2">
                        Index 2
                      </Link>
                    </li>
                    <li>
                      <Link className="dropdown-item" to="/index-3">
                        Index 3
                      </Link>
                    </li>
                  </ul>
                </li>
                <li className="nav-item dropdown">
                  <NavLink
                      className="nav-link dropdown-toggle"
                      to="#"
                      id="navbarDropdown"
                      role="button"
                      data-bs-toggle="dropdown"
                      aria-expanded="false"
                  >
                    Products
                  </NavLink>
                  <ul className="dropdown-menu" aria-labelledby="navbarDropdown">
                    <li>
                      <Link className="dropdown-item" to="/invoice">
                        Invoices
                      </Link>
                    </li>
                    <li>
                      <Link className="dropdown-item" to="/plugin">
                        Plugins
                      </Link>
                    </li>
                  </ul>
                </li>
                <li className="nav-item">
                  <NavLink className="nav-link" to="/supported-coins">
                    Supported Coins
                  </NavLink>
                </li>
                <li className="nav-item dropdown">
                  <NavLink
                      className="nav-link dropdown-toggle"
                      to="#"
                      id="navbarDropdown"
                      role="button"
                      data-bs-toggle="dropdown"
                      aria-expanded="false"
                  >
                    System Status
                  </NavLink>
                  <ul className="dropdown-menu" aria-labelledby="navbarDropdown">
                    <li>
                      <Link className="dropdown-item" to="/platform-status">
                        Platform Uptime
                      </Link>
                    </li>
                    <li>
                      <Link className="dropdown-item" to="/maintenance-status">
                        Maintenance Status
                      </Link>
                    </li>
                    <li>
                      <Link
                          className="dropdown-item"
                          to="/conversion-rate-status"
                      >
                        Conversion Rate Updates
                      </Link>
                    </li>
                    <li>
                      <Link
                          className="dropdown-item"
                          to="/crypto-server-status"
                      >
                        Cryptocurrency Server Status
                      </Link>
                    </li>
                    <li>
                      <Link
                          className="dropdown-item"
                          to="/api-service-status"
                      >
                        API & Service Status
                      </Link>
                    </li>
                  </ul>
                </li>
                <li className="nav-item dropdown">
                  <NavLink
                      className="nav-link dropdown-toggle"
                      to="#"
                      id="navbarDropdown"
                      role="button"
                      data-bs-toggle="dropdown"
                      aria-expanded="false"
                  >
                    Company
                  </NavLink>
                  <ul className="dropdown-menu" aria-labelledby="navbarDropdown">
                    <li>
                      <Link className="dropdown-item" to="/about-us">
                        About
                      </Link>
                    </li>
                    <li>
                      <Link className="dropdown-item" to="/contact-us">
                        Contact Us
                      </Link>
                    </li>
                  </ul>
                </li>
              </ul>
              <div className="d-flex gap-3">
                <Link className="btn btn-outline-primary" to="/sign-in">
                  Sign in
                </Link>
                <Link className="btn btn-primary" to="/sign-up">
                  Get Started
                </Link>
              </div>
            </div>
          </div>
        </div>
      </nav>
  );
};

export default Navbar;
