import React from "react";
import "./hero.css";
import { Link } from "react-router-dom";

const Hero = ({
                  breadcrumbs,
                  title,
                  subtitle,
                  imageSrc,
                  imageAlt
              }) => {
    return (
        <main className="main-wrapper">
            <div className="breadcrumb-area bg-color-white">
                <div className="breadcrumb-content-area">
                    <div className="container">
                        <div className="row">
                            <div className="col-12">
                                <div className="breadcrumb">
                                    <div className="row breadcrumb_inner">
                                        <div className="col-md-12 col-sm-12">
                                            <ul className="breadcrumb-list text-left">
                                                {breadcrumbs.map((breadcrumb, index) => (
                                                    <li
                                                        key={index}
                                                        className={`breadcrumb-item ${
                                                            breadcrumb.active ? "active" : ""
                                                        }`}
                                                    >
                                                        {breadcrumb.link ? (
                                                            <Link to={breadcrumb.link}>
                                                                {breadcrumb.label}
                                                            </Link>
                                                        ) : (
                                                            breadcrumb.label
                                                        )}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="row">
                            <div className="col-lg-5 col-md-10">
                                <div className="section-title-wrapper mt--80 mt_md--0 mt_sm--0">
                                    <h2 className="title">
                                        {title}
                                    </h2>
                                    {subtitle && <p className="stitle">{subtitle}</p>}
                                </div>
                            </div>
                            <div className="col-lg-7">
                                <div className="section-img">
                                    <img
                                        src={imageSrc}
                                        className="img-fluid"
                                        alt={imageAlt}
                                        draggable="false"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
};

export default Hero;
