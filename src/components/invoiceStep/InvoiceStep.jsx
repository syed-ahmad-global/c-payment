import React from 'react';
import "./invoiceStep.css"
import setup from "../../assets/images/icons/step_1.svg"
import receipt from "../../assets/images/icons/step_2.svg"
import handWithCoins from "../../assets/images/icons/step_3.svg"
import arrow from "../../assets/images/elements/step_arrow.svg"
const InvoiceStep = () => {
    return (
        <div className="inv-step-area mb--100 mb_sm--50">
            <div className="container">
                <div className="inv-step-section-wrapper">
                    <div className="row">
                        <div className="col-12">
                            <div className="inv-step-title-wrapper">
                                <h2 className="title">How It <span>Works</span>?</h2>
                            </div>
                        </div>
                    </div>
                    <div className="row">
                        {/*Step 1 */}
                        <div className="col-lg-4 col-md-6 inv-step">
                            <div className="card inv-step-card" data-step="01">
                                <div className="card-body">
                                    <div className="inner">
                                        <img src={setup} alt="Step 1"
                                             draggable="false"/>
                                    </div>
                                    <h3 className="card-title">Setup your Account</h3>
                                    <p className="card-text">
                                        Lorem ipsum dolor sit amet nsectetur. Dapibus adipiscing fusce
                                    </p>
                                </div>
                            </div>
                            <div className="inv-step-card-arrow">
                                <img src={arrow} alt="Arrow" className="arrow" draggable="false"/>
                            </div>
                        </div>

                        {/*Step 2 */}
                        <div className="col-lg-4 col-md-6 inv-step">
                            <div className="card inv-step-card" data-step="02">
                                <div className="card-body">
                                    <div className="inner">
                                        <img src={receipt} alt="reciept" draggable="false"/>
                                    </div>
                                    <h3 className="card-title">Create your Invoice</h3>
                                    <p className="card-text">
                                        Lorem ipsum dolor sit amet nsectetur. Dapibus adipiscing fusce
                                    </p>
                                </div>
                            </div>
                            <div className="inv-step-card-arrow">
                                <img src={arrow} alt="Arrow" className="arrow" draggable="false"/>
                            </div>
                        </div>

                        {/*Step 3*/}
                        <div className="col-lg-4 col-md-6 inv-step">
                            <div className="card inv-step-card" data-step="03">
                                <div className="card-body">
                                    <div className="inner">
                                        <img src={handWithCoins} alt="hand with coin" draggable="false"/>
                                    </div>
                                    <h3 className="card-title">Receive Payments</h3>
                                    <p className="card-text">
                                        Lorem ipsum dolor sit amet nsectetur. Dapibus adipiscing fusce
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="row">
                        <div className="col-12">
                            <div className="inv-step-btn">
                                <a href="#" className="btn btn-primary">Request a demo</a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default InvoiceStep;