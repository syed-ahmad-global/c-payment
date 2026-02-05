import React from 'react';
import "./invoiceArea.css"
import formIllustration from "../../assets/images/imgs/create_invoice.png"

const InvoiceArea = () => {
    return (
        <div className="invoice-area mb--100 mb_sm--50">
            <div className="container">
                <div className="invoice-section-wrapper">
                    <div className="row">
                        <div className="col-lg-5">
                            <div className="invoice-title-wrapper">
                                <h2 className="title">
                                    <span>Boost</span> your Sells
                                </h2>
                                <p className="stitle">
                                    Lorem ipsum dolor sit amet consectetur. Dapibus adipiscing
                                    fusce quam orci nunc facilisis eget quam massa. Et mi
                                    pharetra morb
                                </p>
                            </div>
                            <div className="invoice-list-wrapper">
                                <ul>
                                    {[...Array(3)].map((_, i) => (
                                        <li key={i}>
                                            <i
                                                className={
                                                    i === 0
                                                        ? "far fa-infinity"
                                                        : "far fa-arrows-rotate"
                                                }
                                            ></i>
                                            Instant transactions status updates
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <div className="invoice-btn-wrapper">
                                <a href="#" className="btn btn-primary">
                                    Create your Invoice Now!
                                </a>
                            </div>
                        </div>
                        <div className="col-lg-6 ms-auto">
                            <div className="invoice-image-wrapper mt_md--50 mt_sm--50">
                                <div className="invoice-image-wrapper-inner">
                                    <img
                                        src={formIllustration}
                                        className="img-fluid"
                                        alt="formIllustration"
                                        draggable="false"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

    );
};

export default InvoiceArea;