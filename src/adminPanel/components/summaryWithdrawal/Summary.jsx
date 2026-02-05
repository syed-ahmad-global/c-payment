import React from 'react';
import "./summary.css"

const Summary = () => {
    return (
        <div className="col-xl-12">
            <div>
                <h4 className="fs-24 fw-bold mb-4">Summary</h4>
            </div>
            <div className="row">
                <div className="col-xl-3 col-md-4">
                    {/*card */}
                    <div className="card card-animate">
                        <div className="card-body d-flex flex-column">
                            <div className="d-flex align-items-center mb-5">
                                <div className="flex-grow-1 overflow-hidden">
                                    <div className="avatar-xs flex-shrink-0 mb-1">
                                                                    <span
                                                                        className="avatar-title bg-primary-subtle rounded fs-3">
                                                                        <i className="bx bx-dollar-circle text-primary"></i>
                                                                    </span>
                                    </div>
                                    <p className="fs-14 fw-medium">
                                        Available Balance
                                    </p>
                                </div>
                            </div>
                            <div
                                className="d-flex align-items-end justify-content-between mt-auto">
                                <div>
                                    <h4 className="fs-24 fw-bold ff-secondary">
                                                                    <span className="counter-value"
                                                                          data-target="2567.98">0</span>
                                        USD
                                    </h4>
                                </div>
                            </div>
                            <div className="mt-1">
                                <button
                                    className="btn btn-primary btn-animation waves-effect waves-light fs-16 fw-bold w-100"
                                    data-bs-toggle="modal" data-bs-target="#withdrawModal">
                                    Withdraw
                                </button>
                            </div>
                        </div>
                        {/*end card body */}
                    </div>
                    {/*end card */}
                </div>
                {/*end col */}
                <div className="col-xl-3 col-md-4">
                    {/*card */}
                    <div className="card card-animate">
                        <div className="card-body d-flex flex-column">
                            <div className="d-flex align-items-center mb-5">
                                <div className="flex-grow-1 overflow-hidden">
                                    <div className="avatar-xs flex-shrink-0 mb-1">
                                                                    <span
                                                                        className="avatar-title bg-primary-subtle rounded fs-3">
                                                                        <i className="bx bx-info-circle text-primary"></i>
                                                                    </span>
                                    </div>
                                    <p className="fs-14 fw-medium">
                                        Pending Balance
                                    </p>
                                </div>
                            </div>
                            <div
                                className="d-flex align-items-end justify-content-between mt-auto">
                                <div>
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
    );
};

export default Summary;