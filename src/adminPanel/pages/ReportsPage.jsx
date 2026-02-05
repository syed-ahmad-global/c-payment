import React from 'react';
import wallet from "../assets/images/icons/wallet_add.png"

const ReportsPage = () => {
    return (
        <>
            <div className="main-content">
                <div className="page-content bg-light d-flex justify-content-center align-items-center  min-vh-100">
                    <div className="container-fluid">
                        <div className="row">
                            <div className="col">
                                <div className="h-100">
                                    <div className="row">
                                        <div className="col-xl-6 col-md-8 mx-auto">
                                            {/*card */}
                                            <div className="card w-550 mx-auto rounded-16">
                                                <div className="card-body p-32 p_sm-16">
                                                    <div className="text-center">
                                                        <img src={wallet} alt="wallet" draggable="false"/>
                                                    </div>
                                                    <div className="mt-4">
                                                        <h4 className="fs-24 fw-bold mb-0">Generate Report</h4>
                                                        <p className="text-muted mb-4">
                                                            A brief description.....
                                                        </p>
                                                    </div>
                                                    <form action="javascript:void(0);">
                                                        <div className="row g-3">
                                                            <div className="col-xl-12">
                                                                <div className="select-inner">
                                                                    <select className="js-example-basic-single"
                                                                            id="time"
                                                                            name="time">
                                                                        <option value="all" selected>All Time</option>
                                                                        <option value="custom">Custom</option>
                                                                    </select>
                                                                </div>
                                                            </div>
                                                            {/*end col*/}
                                                            <div className="col-xl-12">
                                                                <div className="select-inner">
                                                                    <select className="js-example-basic-single"
                                                                            name="all-transactions">
                                                                        <option value="all" selected>All Transactions
                                                                        </option>
                                                                        <option value="completed">Completed</option>
                                                                        <option value="failed">Failed</option>
                                                                        <option value="pending">Pending</option>
                                                                    </select>
                                                                </div>
                                                            </div>
                                                            {/*end col*/}
                                                            <div className="col-sm-6 date-input">
                                                                <div className="position-relative">
                                                                    <input type="date"
                                                                           className="form-control custom-input flatpickr"
                                                                           id="fromdate" placeholder="Date From"/>
                                                                    <i className="mdi mdi-calendar-today align-middle calendar"></i>
                                                                </div>
                                                            </div>
                                                            {/*end col*/}
                                                            <div className="col-sm-6 date-input">
                                                                <div className="position-relative">
                                                                    <input type="date"
                                                                           className="form-control custom-input flatpickr"
                                                                           id="todate" placeholder="Date To"/>
                                                                    <i className="mdi mdi-calendar-today align-middle calendar"></i>
                                                                </div>
                                                            </div>
                                                            {/*end col*/}
                                                            <div className="col-xl-12 d-grid gap-2">
                                                                <button type="submit"
                                                                        className="btn btn-primary btn-animation waves-effect waves-light fs-16 fw-bold"
                                                                        data-bs-toggle="modal"
                                                                        data-bs-target="#successModal">
                                                                    Generate Report
                                                                </button>
                                                            </div>
                                                            {/*end col*/}
                                                        </div>
                                                        {/*end row*/}
                                                    </form>
                                                </div>
                                                {/*end card body */}
                                            </div>
                                            {/*end card */}
                                        </div>
                                        {/*end col*/}
                                    </div>
                                    {/*end row */}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {/*Success Modal */}
            <div className="modal fade zoomIn" id="successModal" tabIndex="-1" aria-labelledby="successModalLabel"
                 aria-modal="true">
                <div className="modal-dialog modal-dialog-centered">
                    <div className="modal-content">
                        <div className="modal-header">
                            <button type="button" className="btn-close" data-bs-dismiss="modal"
                                    aria-label="Close"></button>
                        </div>
                        <div className="modal-body text-center pt-0">
                            <div className="col-xl-12">
                                <lord-icon src="https://cdn.lordicon.com/lupuorrc.json" trigger="loop"
                                           colors="primary:#0ab39c,secondary:#405189"
                                           style={{width: "120px", height: "120px"}}>
                                </lord-icon>
                            </div>
                            {/* end col*/}
                            <div className="col-xl-12 mt-4">
                                <h4 className="fs-24 fw-bold">
                                    Your report has been generated <br/> successfully!
                                </h4>
                                <p className="text-muted mb-4">
                                    We sent the report to your email. Please check it out.
                                </p>
                            </div>
                            {/* end col*/}
                            <div className="col-xl-12 mt-4 d-grid gap-2">
                                <button type="submit"
                                        className="btn btn-primary btn-animation waves-effect waves-light fs-16 fw-bold"
                                        data-bs-toggle="modal" data-bs-target="#successModal">
                                    Got It
                                </button>
                            </div>
                            {/* end col*/}
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default ReportsPage;