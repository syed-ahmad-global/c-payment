import React from 'react';
import "./summary.css"

const Summary = () => {
    return (
        <div className="col-xl-12">
            <div>
                {/*Nav tabs */}
                <div className="nav-tab-wrapper">
                    <h4 className="fs-24 fw-bold mb-0">Summary</h4>
                    <ul className="nav nav-pills nav-primary" role="tablist">
                        <li className="nav-item waves-effect waves-light"
                            role="presentation">
                            <a className="nav-link active" data-bs-toggle="tab"
                               href="#daily"
                               role="tab" aria-selected="false" tabIndex="-1">Daily
                            </a>
                        </li>
                        <li className="nav-item waves-effect waves-light"
                            role="presentation">
                            <a className="nav-link" data-bs-toggle="tab" href="#monthly"
                               role="tab" aria-selected="true">Monthly
                            </a>
                        </li>
                        <li className="nav-item waves-effect waves-light"
                            role="presentation">
                            <a className="nav-link" data-bs-toggle="tab" href="#yearly"
                               role="tab" aria-selected="false" tabIndex="-1">Yearly
                            </a>
                        </li>
                    </ul>
                </div>
                {/*Tab panes */}
                <div className="tab-content text-muted">
                    <div className="tab-pane active show" id="daily" role="tabpanel">
                        <div className="row">
                            <div className="col-xl-3 col-md-6">
                                {/*card */}
                                <div className="card card-animate active">
                                    <div className="card-body d-flex flex-column">
                                        <div className="d-flex align-items-center mb-5">
                                            <div className="flex-grow-1 overflow-hidden">
                                                <div
                                                    className="avatar-xs flex-shrink-0 mb-1">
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
                                                <h4
                                                    className="fs-24 fw-bold ff-secondary text-white">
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
                            <div className="col-xl-3 col-md-6">
                                {/*card */}
                                <div className="card card-animate">
                                    <div className="card-body d-flex flex-column">
                                        <div className="d-flex align-items-center mb-5">
                                            <div className="flex-grow-1 overflow-hidden">
                                                <div
                                                    className="avatar-xs flex-shrink-0 mb-1">
                                                                                <span
                                                                                    className="avatar-title bg-primary-subtle rounded fs-3">
                                                                                    <i
                                                                                        className="bx bx-receipt text-primary"></i>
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
                            <div className="col-xl-3 col-md-6">
                                {/*card */}
                                <div className="card card-animate">
                                    <div className="card-body d-flex flex-column">
                                        <div className="d-flex align-items-center mb-5">
                                            <div className="flex-grow-1 overflow-hidden">
                                                <div
                                                    className="avatar-xs flex-shrink-0 mb-1">
                                                                                <span
                                                                                    className="avatar-title bg-primary-subtle rounded fs-3">
                                                                                    <i
                                                                                        className="bx bx-line-chart text-primary"></i>
                                                                                </span>
                                                </div>
                                                <p className="fs-14 fw-medium">
                                                    Average Transaction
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
                            <div className="col-xl-3 col-md-6">
                                {/*card */}
                                <div className="card card-animate">
                                    <div className="card-body d-flex flex-column">
                                        <div className="d-flex align-items-center mb-5">
                                            <div className="flex-grow-1 overflow-hidden">
                                                <div
                                                    className="avatar-xs flex-shrink-0 mb-1">
                                                                                <span
                                                                                    className="avatar-title bg-primary-subtle rounded fs-3">
                                                                                    <i
                                                                                        className="bx bx-file text-primary"></i>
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
                    </div>
                    <div className="tab-pane" id="monthly" role="tabpanel">
                        <div className="row">
                            <div className="col-xl-3 col-md-6">
                                {/*card */}
                                <div className="card card-animate active">
                                    <div className="card-body d-flex flex-column">
                                        <div className="d-flex align-items-center mb-5">
                                            <div className="flex-grow-1 overflow-hidden">
                                                <div
                                                    className="avatar-xs flex-shrink-0 mb-1">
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
                                                                                2.55%
                                                                                <i
                                                                                    className="mdi mdi-trending-up fs-13 align-middle"></i>
                                                                            </span>
                                                <h4
                                                    className="fs-24 fw-bold ff-secondary text-white">
                                                                                <span className="counter-value"
                                                                                      data-target="3653.98">0</span>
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
                            <div className="col-xl-3 col-md-6">
                                {/*card */}
                                <div className="card card-animate">
                                    <div className="card-body d-flex flex-column">
                                        <div className="d-flex align-items-center mb-5">
                                            <div className="flex-grow-1 overflow-hidden">
                                                <div
                                                    className="avatar-xs flex-shrink-0 mb-1">
                                                                                <span
                                                                                    className="avatar-title bg-primary-subtle rounded fs-3">
                                                                                    <i
                                                                                        className="bx bx-receipt text-primary"></i>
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
                                                                                className="badge bg-success-subtle text-succes fs-14 mb-1">
                                                                                2.55%
                                                                                <i
                                                                                    className="mdi mdi-trending-up fs-13 align-middle"></i>
                                                                            </span>
                                                <h4 className="fs-24 fw-bold ff-secondary">
                                                                                <span className="counter-value"
                                                                                      data-target="3653.98">0</span>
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
                            <div className="col-xl-3 col-md-6">
                                {/*card */}
                                <div className="card card-animate">
                                    <div className="card-body d-flex flex-column">
                                        <div className="d-flex align-items-center mb-5">
                                            <div className="flex-grow-1 overflow-hidden">
                                                <div
                                                    className="avatar-xs flex-shrink-0 mb-1">
                                                                                <span
                                                                                    className="avatar-title bg-primary-subtle rounded fs-3">
                                                                                    <i
                                                                                        className="bx bx-line-chart text-primary"></i>
                                                                                </span>
                                                </div>
                                                <p className="fs-14 fw-medium">
                                                    Average Transaction
                                                </p>
                                            </div>
                                        </div>
                                        <div
                                            className="d-flex align-items-end justify-content-between mt-auto">
                                            <div>
                                                                            <span
                                                                                className="badge bg-success-subtle text-success fs-14 mb-1">
                                                                                2.55%
                                                                                <i
                                                                                    className="mdi mdi-trending-up fs-13 align-middle"></i>
                                                                            </span>
                                                <h4 className="fs-24 fw-bold ff-secondary">
                                                                                <span className="counter-value"
                                                                                      data-target="3653.98">0</span>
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
                            <div className="col-xl-3 col-md-6">
                                {/*card */}
                                <div className="card card-animate">
                                    <div className="card-body d-flex flex-column">
                                        <div className="d-flex align-items-center mb-5">
                                            <div className="flex-grow-1 overflow-hidden">
                                                <div
                                                    className="avatar-xs flex-shrink-0 mb-1">
                                                                                <span
                                                                                    className="avatar-title bg-primary-subtle rounded fs-3">
                                                                                    <i
                                                                                        className="bx bx-file text-primary"></i>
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
                                                                                2.55%
                                                                                <i
                                                                                    className="mdi mdi-trending-up fs-13 align-middle"></i>
                                                                            </span>
                                                <h4 className="fs-24 fw-bold ff-secondary">
                                                                                <span className="counter-value"
                                                                                      data-target="3667.98">0</span>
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
                    </div>
                    <div className="tab-pane" id="yearly" role="tabpanel">
                        <div className="row">
                            <div className="col-xl-3 col-md-6">
                                {/*card */}
                                <div className="card card-animate active">
                                    <div className="card-body d-flex flex-column">
                                        <div className="d-flex align-items-center mb-5">
                                            <div className="flex-grow-1 overflow-hidden">
                                                <div
                                                    className="avatar-xs flex-shrink-0 mb-1">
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
                                                                                2.69%
                                                                                <i
                                                                                    className="mdi mdi-trending-up fs-13 align-middle"></i>
                                                                            </span>
                                                <h4
                                                    className="fs-24 fw-bold ff-secondary text-white">
                                                                                <span className="counter-value"
                                                                                      data-target="6947.98">0</span>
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
                            <div className="col-xl-3 col-md-6">
                                {/*card */}
                                <div className="card card-animate">
                                    <div className="card-body d-flex flex-column">
                                        <div className="d-flex align-items-center mb-5">
                                            <div className="flex-grow-1 overflow-hidden">
                                                <div
                                                    className="avatar-xs flex-shrink-0 mb-1">
                                                                                <span
                                                                                    className="avatar-title bg-primary-subtle rounded fs-3">
                                                                                    <i
                                                                                        className="bx bx-receipt text-primary"></i>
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
                                                                                className="badge bg-success-subtle text-succes fs-14 mb-1">
                                                                                2.69%
                                                                                <i
                                                                                    className="mdi mdi-trending-up fs-13 align-middle"></i>
                                                                            </span>
                                                <h4 className="fs-24 fw-bold ff-secondary">
                                                                                <span className="counter-value"
                                                                                      data-target="6947.98">0</span>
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
                            <div className="col-xl-3 col-md-6">
                                {/*card */}
                                <div className="card card-animate">
                                    <div className="card-body d-flex flex-column">
                                        <div className="d-flex align-items-center mb-5">
                                            <div className="flex-grow-1 overflow-hidden">
                                                <div
                                                    className="avatar-xs flex-shrink-0 mb-1">
                                                                                <span
                                                                                    className="avatar-title bg-primary-subtle rounded fs-3">
                                                                                    <i
                                                                                        className="bx bx-line-chart text-primary"></i>
                                                                                </span>
                                                </div>
                                                <p className="fs-14 fw-medium">
                                                    Average Transaction
                                                </p>
                                            </div>
                                        </div>
                                        <div
                                            className="d-flex align-items-end justify-content-between mt-auto">
                                            <div>
                                                                            <span
                                                                                className="badge bg-success-subtle text-success fs-14 mb-1">
                                                                                2.69%
                                                                                <i
                                                                                    className="mdi mdi-trending-up fs-13 align-middle"></i>
                                                                            </span>
                                                <h4 className="fs-24 fw-bold ff-secondary">
                                                                                <span className="counter-value"
                                                                                      data-target="6947.98">0</span>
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
                            <div className="col-xl-3 col-md-6">
                                {/*card */}
                                <div className="card card-animate">
                                    <div className="card-body d-flex flex-column">
                                        <div className="d-flex align-items-center mb-5">
                                            <div className="flex-grow-1 overflow-hidden">
                                                <div
                                                    className="avatar-xs flex-shrink-0 mb-1">
                                                                                <span
                                                                                    className="avatar-title bg-primary-subtle rounded fs-3">
                                                                                    <i
                                                                                        className="bx bx-file text-primary"></i>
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
                                                                                2.69%
                                                                                <i
                                                                                    className="mdi mdi-trending-up fs-13 align-middle"></i>
                                                                            </span>
                                                <h4 className="fs-24 fw-bold ff-secondary">
                                                                                <span className="counter-value"
                                                                                      data-target="6947.98">0</span>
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
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Summary;