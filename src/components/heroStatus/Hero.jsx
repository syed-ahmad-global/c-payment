import React from "react";
import "./hero.css";

const Hero = ({logoSrc, title, subtitle, buttonText, onButtonClick}) => {
    return (
        <div className="header-area pt--50 pt_sm--20">
            <div className="container">
                <div className="header-container">
                    <div className="row">
                        <div className="col-md-12">
                            <div className="header-container-wrapper">
                                <div className="header-container-logo">
                                    <img src={logoSrc} className="logo" alt="logo" draggable="false"/>
                                </div>
                                <div className="header-container-content">
                                    <div className="header-container-item">
                                        <h1 className="header-title">{title}</h1>
                                        <p className="header-text">{subtitle}</p>
                                    </div>
                                    <button className="btn btn-primary" onClick={onButtonClick}>
                                        {buttonText}
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Hero;
