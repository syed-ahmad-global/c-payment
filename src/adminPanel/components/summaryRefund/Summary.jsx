import React from 'react';

const Summary = () => {
    return (
        <div className="col-xl-8 col-summary">
            <div className="card bg-transparent shadow-none">
                <div>
                    <h4 className="fs-24 fw-bold mb-4">Summary</h4>
                </div>
                <div className="row">
                    <div className="col-xl-4 col-md-4">
                        {/*card */}
                        <div className="card card-animate active">
                            <div className="card-body d-flex flex-column">
                                <div className="d-flex align-items-center mb-5">
                                    <div className="flex-grow-1 overflow-hidden">
                                        <div className="avatar-xs flex-shrink-0 mb-1">
                                                                        <span
                                                                            className="avatar-title bg-primary-subtle rounded fs-3">
                                                                            <i
                                                                                className="bx bx-wallet-alt text-primary"></i>
                                                                        </span>
                                        </div>
                                        <p className="fs-14 fw-medium text-white">
                                            Total Balance
                                        </p>
                                    </div>
                                </div>
                                <div
                                    className="d-flex align-items-end justify-content-between mt-auto">
                                    <div>
                                                                    <span
                                                                        className="badge bg-success-subtle text-success fs-14 mb-1">
                                                                        2.45%
                                                                        <i
                                                                            className="mdi mdi-trending-up fs-13 align-middle"></i>
                                                                    </span>
                                        <h4 className="fs-24 fw-bold ff-secondary text-white">
                                                                        <span className="counter-value"
                                                                              data-target="2567.98">0</span>
                                            USD
                                        </h4>
                                    </div>
                                </div>
                            </div>
                            {/*end card body */}
                        </div>
                        {/*end card */}
                    </div>
                    {/*end col */}
                    <div className="col-xl-4 col-md-4">
                        {/*card */}
                        <div className="card card-animate">
                            <div className="card-body d-flex flex-column">
                                <div className="d-flex align-items-center mb-5">
                                    <div className="flex-grow-1 overflow-hidden">
                                        <div className="avatar-xs flex-shrink-0 mb-1">
                                                                        <span
                                                                            className="avatar-title bg-primary-subtle rounded fs-3">
                                                                            <i className="bx bx-receipt text-primary"></i>
                                                                        </span>
                                        </div>
                                        <p className="fs-14 fw-medium">
                                            Total Transactions
                                        </p>
                                    </div>
                                </div>
                                <div
                                    className="d-flex align-items-end justify-content-between mt-auto">
                                    <div>
                                                                    <span
                                                                        className="badge bg-success-subtle text-success fs-14 mb-1">
                                                                        2.45%
                                                                        <i
                                                                            className="mdi mdi-trending-up fs-13 align-middle"></i>
                                                                    </span>
                                        <h4 className="fs-24 fw-bold ff-secondary">
                                                                        <span className="counter-value"
                                                                              data-target="2567.98">0</span>
                                            USD
                                        </h4>
                                    </div>
                                </div>
                            </div>
                            {/*end card body */}
                        </div>
                        {/*end card */}
                    </div>
                    {/*end col */}
                    <div className="col-xl-4 col-md-4">
                        {/*card */}
                        <div className="card card-animate">
                            <div className="card-body d-flex flex-column">
                                <div className="d-flex align-items-center mb-5">
                                    <div className="flex-grow-1 overflow-hidden">
                                        <div className="avatar-xs flex-shrink-0 mb-1">
                                                                        <span
                                                                            className="avatar-title bg-primary-subtle rounded fs-3">
                                                                            <i className="bx bx-file text-primary"></i>
                                                                        </span>
                                        </div>
                                        <p className="fs-14 fw-medium">
                                            Total Refunds
                                        </p>
                                    </div>
                                </div>
                                <div
                                    className="d-flex align-items-end justify-content-between mt-auto">
                                    <div>
                                                                    <span
                                                                        className="badge bg-success-subtle text-success fs-14 mb-1">
                                                                        2.45%
                                                                        <i
                                                                            className="mdi mdi-trending-up fs-13 align-middle"></i>
                                                                    </span>
                                        <h4 className="fs-24 fw-bold ff-secondary">
                                                                        <span className="counter-value"
                                                                              data-target="2567.98">0</span>
                                            USD
                                        </h4>
                                    </div>
                                </div>
                            </div>
                            {/*end card body */}
                        </div>
                        {/*end card */}
                    </div>
                    {/*end col */}
                </div>
                {/*end row */}
            </div>
        </div>
    );
};

export default Summary;