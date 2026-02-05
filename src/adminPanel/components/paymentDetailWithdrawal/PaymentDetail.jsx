import React from 'react';
import "./paymentDetail.css"
import bitcionImg from "../../assets/images/icons/bitcoin.svg";

const PaymentDetail = () => {
    return (
        <div className="col-xl-12">
            <div className="table-wrapper" id="tableContainer">
                <div className="row mb-4 align-items-center">
                    <div className="col-sm-5">
                        <div>
                            <h4 className="fs-24 fw-bold mb-0">Payment Details</h4>
                        </div>
                    </div>
                    {/*end col */}
                </div>
                {/*end row */}
                <div className="row mb-4 align-items-center">
                    <div className="col-lg-6 pe-0 mb-4 mb-lg-0">
                        {/*Nav tabs */}
                        <ul className="nav nav-tabs-custom card-header-tabs border-bottom-0"
                            role="tablist">
                            <li className="nav-item">
                                <a className="nav-link active fw-semibold"
                                   data-bs-toggle="tab"
                                   href="#productnav-withdraw" role="tab">
                                    Withdraw
                                </a>
                            </li>
                            <li className="nav-item">
                                <a className="nav-link fw-semibold" data-bs-toggle="tab"
                                   href="#productnav-autoWithdraw" role="tab">
                                    Auto-Withdraw
                                </a>
                            </li>
                        </ul>
                    </div>
                    {/*end col */}
                    <div className="col-lg-6">
                        <div className="d-flex flex-wrap justify-content-sm-end">
                            <div
                                className="col-lg-6 col-md-8 col-12 search-box mb-3 mb-sm-0 pe-sm-2">
                                <input type="text" className="form-control search"
                                       id="searchField"
                                       onKeyUp="tablesSearch()"
                                       placeholder="Search anything here...."/>
                                <i className="ri-search-line search-icon"></i>
                            </div>
                            {/*end col */}
                            <div className="col-lg-auto col-md-2 col-6 pe-2 pe-sm-0">
                                <button
                                    className="btn btn-primary waves-effect waves-light w-100">
                                    <i className="las la-download align-middle"></i>
                                    Download
                                </button>
                            </div>
                            {/*end col */}
                            <div className="col-lg-auto col-md-2 col-6 ps-2">
                                <button
                                    className="btn btn-outline-secondary waves-effect waves-light w-100">
                                    <i className="ri-filter-3-fill align-middle"></i>
                                    Filter
                                </button>
                            </div>
                            {/*end col */}
                        </div>
                    </div>
                    {/*end col */}
                </div>
                {/*end row */}
                <div className="row mb-4">
                    <div className="col-sm-8">
                        <div className="d-md-flex align-items-center gap-3 gap-md-2">
                            <div className="col-lg-3 mb-3 mb-sm-0">
                                <select className="js-example-basic-single"
                                        name="request-id">
                                    <option selected>Request ID</option>
                                    <option value="REQ-1001">REQ-1001</option>
                                    <option value="REQ-1002">REQ-1002</option>
                                    <option value="REQ-1003">REQ-1003</option>
                                    <option value="REQ-1004">REQ-1004</option>
                                    <option value="REQ-1005">REQ-1005</option>
                                </select>
                            </div>
                            {/*end col */}
                            <div className="col-lg-3 mb-3 mb-sm-0">
                                <select className="js-example-basic-single"
                                        name="transaction-id">
                                    <option selected>Transaction ID</option>
                                    <option value="TX12345">TX12345</option>
                                    <option value="TX12346">TX12346</option>
                                    <option value="TX12347">TX12347</option>
                                    <option value="TX12348">TX12348</option>
                                    <option value="TX12349">TX12349</option>
                                </select>
                            </div>
                            {/*end col */}
                            <div className="col-lg-3 mb-3 mb-sm-0">
                                <select className="js-example-basic-single"
                                        name="select-date">
                                    <option selected>Select Date</option>
                                    <option value="2024-12-01">Dec 1, 2024</option>
                                    <option value="2024-12-02">Dec 2, 2024</option>
                                    <option value="2024-12-03">Dec 3, 2024</option>
                                    <option value="2024-12-04">Dec 4, 2024</option>
                                    <option value="2024-12-05">Dec 5, 2024</option>
                                </select>
                            </div>
                            {/*end col */}
                            <div className="col-lg-3 mb-3 mb-sm-0">
                                <select className="js-example-basic-single"
                                        name="select-status">
                                    <option selected>Select Status</option>
                                    <option value="completed">Completed</option>
                                    <option value="failed">Failed</option>
                                    <option value="pending">Pending</option>
                                </select>
                            </div>
                            {/*end col */}
                        </div>
                    </div>
                    {/*end col */}
                    <div className="col-sm-4">
                        <div className="d-flex justify-content-sm-end gap-md-2">
                            <div className="col-md-auto col-6 pe-2 pe-sm-0">
                                <button
                                    className="btn btn-primary waves-effect waves-light px-lg-5 px-md-3 w-100">Apply
                                </button>
                            </div>
                            {/*end col */}
                            <div className="col-md-auto col-6 ps-2 ps-sm-0">
                                <button
                                    className="btn btn-outline-secondary waves-effect waves-light px-lg-5 px-md-3 w-100">Clear
                                </button>
                            </div>
                            {/*end col */}
                        </div>
                    </div>
                </div>
                {/*end row */}
                <div className="row">
                    <div className="col-xl-12">
                        <div className="tab-content text-muted">
                            <div className="tab-pane active" id="productnav-withdraw"
                                 role="tabpanel">
                                <div className="card">
                                    <div className="card-body">
                                        <div className="table-responsive table-card mb-1">
                                            <table
                                                className="table table-borderless table-centered align-middle table-nowrap mb-0"
                                                id="tableWithdraw">
                                                <thead className="table-light">
                                                <tr>
                                                    <th scope="col">Created at</th>
                                                    <th scope="col">Deposit to</th>
                                                    <th scope="col">Amount</th>
                                                    <th scope="col">Currency</th>
                                                    <th scope="col">Fee</th>
                                                    <th scope="col">Status</th>
                                                    <th scope="col">Action</th>
                                                </tr>
                                                </thead>
                                                <tbody className="list">
                                                <tr>
                                                    <td className="created-at">09 Sep 2024
                                                    </td>
                                                    <td className="deposit">#4567987576</td>
                                                    <td className="amount">2,3467$</td>
                                                    <td className="currency">
                                                        <div
                                                            className="d-flex align-items-center">
                                                            <div
                                                                className="flex-shrink-0 me-2">
                                                                <img
                                                                    src={bitcionImg}
                                                                    alt="bitcoin"
                                                                    draggable="false"
                                                                    className="avatar-xxs rounded-circle material-shadow position-relative"/>
                                                            </div>
                                                            <div
                                                                className="flex-grow-1 text-primary">
                                                                USD
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td className="fee">2,3467$</td>
                                                    <td className="status">
                                                                                        <span
                                                                                            className="badge bg-success-subtle text-success fs-14">Completed</span>
                                                    </td>
                                                    <td className="action">
                                                        <div
                                                            className="d-flex align-items-center gap-3">
                                                            <div
                                                                className="avatar-xxs flex-shrink-0 mb-1">
                                                                                                <span
                                                                                                    className="avatar-title bg-primary-subtle rounded fs-18 cursor-pointer">
                                                                                                    <i
                                                                                                        className="ri-eye-line text-primary"></i>
                                                                                                </span>
                                                            </div>
                                                            <div
                                                                className="avatar-xxs flex-shrink-0 mb-1">
                                                                                                <span
                                                                                                    className="avatar-title bg-danger-subtle rounded fs-18 cursor-pointer">
                                                                                                    <i
                                                                                                        className="bx bx-trash text-danger"></i>
                                                                                                </span>
                                                            </div>
                                                        </div>
                                                    </td>
                                                </tr>
                                                {/*end tr */}
                                                <tr>
                                                    <td className="created-at">09 Sep 2024
                                                    </td>
                                                    <td className="deposit">#4567987576</td>
                                                    <td className="amount">2,3467$</td>
                                                    <td className="currency">
                                                        <div
                                                            className="d-flex align-items-center">
                                                            <div
                                                                className="flex-shrink-0 me-2">
                                                                <img
                                                                    src={bitcionImg}
                                                                    alt="bitcoin"
                                                                    draggable="false"
                                                                    className="avatar-xxs rounded-circle material-shadow position-relative"/>
                                                            </div>
                                                            <div
                                                                className="flex-grow-1 text-primary">
                                                                BTC
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td className="fee">2,3467$</td>
                                                    <td className="status">
                                                                                        <span
                                                                                            className="badge bg-danger-subtle text-danger fs-14">Failed</span>
                                                    </td>
                                                    <td className="action">
                                                        <div
                                                            className="d-flex align-items-center gap-3">
                                                            <div
                                                                className="avatar-xxs flex-shrink-0 mb-1">
                                                                                                <span
                                                                                                    className="avatar-title bg-primary-subtle rounded fs-18 cursor-pointer"
                                                                                                    data-bs-toggle="modal"
                                                                                                    data-bs-target="#failedDetailModal">
                                                                                                    <i
                                                                                                        className="ri-eye-line text-primary"></i>
                                                                                                </span>
                                                            </div>
                                                            <div
                                                                className="avatar-xxs flex-shrink-0 mb-1">
                                                                                                <span
                                                                                                    className="avatar-title bg-danger-subtle rounded fs-18 cursor-pointer">
                                                                                                    <i
                                                                                                        className="bx bx-trash text-danger"></i>
                                                                                                </span>
                                                            </div>
                                                        </div>
                                                    </td>
                                                </tr>
                                                {/*end tr */}
                                                <tr>
                                                    <td className="created-at">09 Sep 2024
                                                    </td>
                                                    <td className="deposit">#4567987576</td>
                                                    <td className="amount">2,3467$</td>
                                                    <td className="currency">
                                                        <div
                                                            className="d-flex align-items-center">
                                                            <div
                                                                className="flex-shrink-0 me-2">
                                                                <img
                                                                    src={bitcionImg}
                                                                    alt="bitcoin"
                                                                    draggable="false"
                                                                    className="avatar-xxs rounded-circle material-shadow position-relative"/>
                                                            </div>
                                                            <div
                                                                className="flex-grow-1 text-primary">
                                                                BTC
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td className="fee">2,3467$</td>
                                                    <td className="status">
                                                                                        <span
                                                                                            className="badge bg-secondary-subtle text-secondary fs-14">Pending</span>
                                                    </td>
                                                    <td className="action">
                                                        <div
                                                            className="d-flex align-items-center gap-3">
                                                            <div
                                                                className="avatar-xxs flex-shrink-0 mb-1">
                                                                                                <span
                                                                                                    className="avatar-title bg-primary-subtle rounded fs-18 cursor-pointer">
                                                                                                    <i
                                                                                                        className="ri-eye-line text-primary"></i>
                                                                                                </span>
                                                            </div>
                                                            <div
                                                                className="avatar-xxs flex-shrink-0 mb-1">
                                                                                                <span
                                                                                                    className="avatar-title bg-danger-subtle rounded fs-18 cursor-pointer">
                                                                                                    <i
                                                                                                        className="bx bx-trash text-danger"></i>
                                                                                                </span>
                                                            </div>
                                                        </div>
                                                    </td>
                                                </tr>
                                                {/*end tr */}
                                                <tr>
                                                    <td className="created-at">09 Sep 2024
                                                    </td>
                                                    <td className="deposit">#4567987576</td>
                                                    <td className="amount">2,3467$</td>
                                                    <td className="currency">
                                                        <div
                                                            className="d-flex align-items-center">
                                                            <div
                                                                className="flex-shrink-0 me-2">
                                                                <img
                                                                    src={bitcionImg}
                                                                    alt="bitcoin"
                                                                    draggable="false"
                                                                    className="avatar-xxs rounded-circle material-shadow position-relative"/>
                                                            </div>
                                                            <div
                                                                className="flex-grow-1 text-primary">
                                                                BTC
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td className="fee">2,3467$</td>
                                                    <td className="status">
                                                                                        <span
                                                                                            className="badge bg-danger-subtle text-danger fs-14">Cancelled</span>
                                                    </td>
                                                    <td className="action">
                                                        <div
                                                            className="d-flex align-items-center gap-3">
                                                            <div
                                                                className="avatar-xxs flex-shrink-0 mb-1">
                                                                                                <span
                                                                                                    className="avatar-title bg-primary-subtle rounded fs-18 cursor-pointer">
                                                                                                    <i
                                                                                                        className="ri-eye-line text-primary"></i>
                                                                                                </span>
                                                            </div>
                                                            <div
                                                                className="avatar-xxs flex-shrink-0 mb-1">
                                                                                                <span
                                                                                                    className="avatar-title bg-danger-subtle rounded fs-18 cursor-pointer">
                                                                                                    <i
                                                                                                        className="bx bx-trash text-danger"></i>
                                                                                                </span>
                                                            </div>
                                                        </div>
                                                    </td>
                                                </tr>
                                                {/*end tr */}
                                                <tr>
                                                    <td className="created-at">09 Sep 2024
                                                    </td>
                                                    <td className="deposit">#4567987576</td>
                                                    <td className="amount">2,3467$</td>
                                                    <td className="currency">
                                                        <div
                                                            className="d-flex align-items-center">
                                                            <div
                                                                className="flex-shrink-0 me-2">
                                                                <img
                                                                    src={bitcionImg}
                                                                    alt="bitcoin"
                                                                    draggable="false"
                                                                    className="avatar-xxs rounded-circle material-shadow position-relative"/>
                                                            </div>
                                                            <div
                                                                className="flex-grow-1 text-primary">
                                                                ETH
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td className="fee">2,3467$</td>
                                                    <td className="status">
                                                                                        <span
                                                                                            className="badge bg-success-subtle text-success fs-14">Completed</span>
                                                    </td>
                                                    <td className="action">
                                                        <div
                                                            className="d-flex align-items-center gap-3">
                                                            <div
                                                                className="avatar-xxs flex-shrink-0 mb-1">
                                                                                                <span
                                                                                                    className="avatar-title bg-primary-subtle rounded fs-18 cursor-pointer">
                                                                                                    <i
                                                                                                        className="ri-eye-line text-primary"></i>
                                                                                                </span>
                                                            </div>
                                                            <div
                                                                className="avatar-xxs flex-shrink-0 mb-1">
                                                                                                <span
                                                                                                    className="avatar-title bg-danger-subtle rounded fs-18 cursor-pointer">
                                                                                                    <i
                                                                                                        className="bx bx-trash text-danger"></i>
                                                                                                </span>
                                                            </div>
                                                        </div>
                                                    </td>
                                                </tr>
                                                {/*end tr */}
                                                <tr>
                                                    <td className="created-at">09 Sep 2024
                                                    </td>
                                                    <td className="deposit">#4567987576</td>
                                                    <td className="amount">2,3467$</td>
                                                    <td className="currency">
                                                        <div
                                                            className="d-flex align-items-center">
                                                            <div
                                                                className="flex-shrink-0 me-2">
                                                                <img
                                                                    src={bitcionImg}
                                                                    alt="bitcoin"
                                                                    draggable="false"
                                                                    className="avatar-xxs rounded-circle material-shadow position-relative"/>
                                                            </div>
                                                            <div
                                                                className="flex-grow-1 text-primary">
                                                                ETH
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td className="fee">2,3467$</td>
                                                    <td className="status">
                                                                                        <span
                                                                                            className="badge bg-success-subtle text-success fs-14">Completed</span>
                                                    </td>
                                                    <td className="action">
                                                        <div
                                                            className="d-flex align-items-center gap-3">
                                                            <div
                                                                className="avatar-xxs flex-shrink-0 mb-1">
                                                                                                <span
                                                                                                    className="avatar-title bg-primary-subtle rounded fs-18 cursor-pointer">
                                                                                                    <i
                                                                                                        className="ri-eye-line text-primary"></i>
                                                                                                </span>
                                                            </div>
                                                            <div
                                                                className="avatar-xxs flex-shrink-0 mb-1">
                                                                                                <span
                                                                                                    className="avatar-title bg-danger-subtle rounded fs-18 cursor-pointer">
                                                                                                    <i
                                                                                                        className="bx bx-trash text-danger"></i>
                                                                                                </span>
                                                            </div>
                                                        </div>
                                                    </td>
                                                </tr>
                                                {/*end tr */}
                                                </tbody>
                                            </table>
                                        </div>
                                    </div>
                                    {/*end card body */}
                                </div>
                                {/*end card*/}
                            </div>
                            {/*end tab pane */}

                            <div className="tab-pane" id="productnav-autoWithdraw"
                                 role="tabpanel">
                                <div className="card">
                                    <div className="card-body">
                                        <div className="table-responsive table-card mb-1">
                                            <table
                                                className="table table-borderless table-centered align-middle table-nowrap mb-0"
                                                id="tableAutoWithdraw">
                                                <thead className="table-light">
                                                <tr>
                                                    <th scope="col">Date</th>
                                                    <th scope="col">Deposit to</th>
                                                    <th scope="col">Amount</th>
                                                    <th scope="col">Currency</th>
                                                    <th scope="col">Repeat</th>
                                                    <th scope="col">Status</th>
                                                    <th scope="col">Action</th>
                                                </tr>
                                                </thead>
                                                <tbody className="list">
                                                <tr>
                                                    <td className="date">09 Sep 2024</td>
                                                    <td className="id">
                                                        #4567987576
                                                    </td>
                                                    <td className="amount">2,3467$</td>
                                                    <td className="currency">
                                                        <div
                                                            className="d-flex align-items-center">
                                                            <div
                                                                className="flex-shrink-0 me-2">
                                                                <img
                                                                    src={bitcionImg}
                                                                    alt="bitcoin"
                                                                    draggable="false"
                                                                    className="avatar-xxs rounded-circle material-shadow position-relative"/>
                                                            </div>
                                                            <div
                                                                className="flex-grow-1 text-primary">
                                                                USD
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td className="repeat">
                                                        <p className="text-primary mb-0">
                                                            Weekly</p>
                                                        <p className="mb-0">On Tuesday,
                                                            14Sep</p>
                                                    </td>
                                                    <td className="status">
                                                                                        <span
                                                                                            className="badge bg-success-subtle text-success fs-14">Active</span>
                                                    </td>
                                                    <td className="action">
                                                        <div
                                                            className="d-flex align-items-center gap-3">
                                                            <div
                                                                className="form-check form-switch toggle">
                                                                <input
                                                                    className="form-check-input code-switcher"
                                                                    type="checkbox"
                                                                    id="base-class"
                                                                    checked/>
                                                            </div>
                                                            <div
                                                                className="avatar-xxs flex-shrink-0 mb-1">
                                                                                                <span
                                                                                                    className="avatar-title bg-primary-subtle rounded fs-18 cursor-pointer">
                                                                                                    <i
                                                                                                        className="bx bx-edit text-primary"></i>
                                                                                                </span>
                                                            </div>
                                                            <div
                                                                className="avatar-xxs flex-shrink-0 mb-1">
                                                                                                <span
                                                                                                    className="avatar-title bg-danger-subtle rounded fs-18 cursor-pointer">
                                                                                                    <i
                                                                                                        className="bx bx-trash text-danger"></i>
                                                                                                </span>
                                                            </div>
                                                        </div>
                                                    </td>
                                                </tr>
                                                {/*end tr */}
                                                <tr>
                                                    <td className="date">09 Sep 2024</td>
                                                    <td className="id">
                                                        #4567987576
                                                    </td>
                                                    <td className="amount">2,3467$</td>
                                                    <td className="currency">
                                                        <div
                                                            className="d-flex align-items-center">
                                                            <div
                                                                className="flex-shrink-0 me-2">
                                                                <img
                                                                    src={bitcionImg}
                                                                    alt="bitcoin"
                                                                    draggable="false"
                                                                    className="avatar-xxs rounded-circle material-shadow position-relative"/>
                                                            </div>
                                                            <div
                                                                className="flex-grow-1 text-primary">
                                                                BTC
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td className="repeat">
                                                        <p className="text-primary mb-0">
                                                            Weekly</p>
                                                        <p className="mb-0">On Tuesday,
                                                            14Sep</p>
                                                    </td>
                                                    <td className="status">
                                                                                        <span
                                                                                            className="badge bg-success-subtle text-success fs-14">Active</span>
                                                    </td>
                                                    <td className="action">
                                                        <div
                                                            className="d-flex align-items-center gap-3">
                                                            <div
                                                                className="form-check form-switch toggle">
                                                                <input
                                                                    className="form-check-input code-switcher"
                                                                    type="checkbox"
                                                                    id="base-class"
                                                                    checked/>
                                                            </div>
                                                            <div
                                                                className="avatar-xxs flex-shrink-0 mb-1">
                                                                                                <span
                                                                                                    className="avatar-title bg-primary-subtle rounded fs-18 cursor-pointer">
                                                                                                    <i
                                                                                                        className="bx bx-edit text-primary"></i>
                                                                                                </span>
                                                            </div>
                                                            <div
                                                                className="avatar-xxs flex-shrink-0 mb-1">
                                                                                                <span
                                                                                                    className="avatar-title bg-danger-subtle rounded fs-18 cursor-pointer">
                                                                                                    <i
                                                                                                        className="bx bx-trash text-danger"></i>
                                                                                                </span>
                                                            </div>
                                                        </div>
                                                    </td>
                                                </tr>
                                                {/*end tr */}
                                                <tr>
                                                    <td className="date">09 Sep 2024</td>
                                                    <td className="id">
                                                        #4567987576
                                                    </td>
                                                    <td className="amount">2,3467$</td>
                                                    <td className="currency">
                                                        <div
                                                            className="d-flex align-items-center">
                                                            <div
                                                                className="flex-shrink-0 me-2">
                                                                <img
                                                                    src={bitcionImg}
                                                                    alt="bitcoin"
                                                                    draggable="false"
                                                                    className="avatar-xxs rounded-circle material-shadow position-relative"/>
                                                            </div>
                                                            <div
                                                                className="flex-grow-1 text-primary">
                                                                BTC
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td className="repeat">
                                                        <p className="text-primary mb-0">
                                                            Weekly</p>
                                                        <p className="mb-0">On Tuesday,
                                                            14Sep</p>
                                                    </td>
                                                    <td className="status">
                                                                                        <span
                                                                                            className="badge bg-secondary-subtle text-secondary fs-14">Inactive</span>
                                                    </td>
                                                    <td className="action">
                                                        <div
                                                            className="d-flex align-items-center gap-3">
                                                            <div
                                                                className="form-check form-switch toggle">
                                                                <input
                                                                    className="form-check-input code-switcher"
                                                                    type="checkbox"
                                                                    id="base-class"/>
                                                            </div>
                                                            <div
                                                                className="avatar-xxs flex-shrink-0 mb-1">
                                                                                                <span
                                                                                                    className="avatar-title bg-primary-subtle rounded fs-18 cursor-pointer">
                                                                                                    <i
                                                                                                        className="bx bx-edit text-primary"></i>
                                                                                                </span>
                                                            </div>
                                                            <div
                                                                className="avatar-xxs flex-shrink-0 mb-1">
                                                                                                <span
                                                                                                    className="avatar-title bg-danger-subtle rounded fs-18 cursor-pointer">
                                                                                                    <i
                                                                                                        className="bx bx-trash text-danger"></i>
                                                                                                </span>
                                                            </div>
                                                        </div>
                                                    </td>
                                                </tr>
                                                {/*end tr */}
                                                <tr>
                                                    <td className="date">09 Sep 2024</td>
                                                    <td className="id">
                                                        #4567987576
                                                    </td>
                                                    <td className="amount">2,3467$</td>
                                                    <td className="currency">
                                                        <div
                                                            className="d-flex align-items-center">
                                                            <div
                                                                className="flex-shrink-0 me-2">
                                                                <img
                                                                    src={bitcionImg}
                                                                    alt="bitcoin"
                                                                    draggable="false"
                                                                    className="avatar-xxs rounded-circle material-shadow position-relative"/>
                                                            </div>
                                                            <div
                                                                className="flex-grow-1 text-primary">
                                                                BTC
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td className="repeat">
                                                        <p className="text-primary mb-0">
                                                            Weekly</p>
                                                        <p className="mb-0">On Tuesday,
                                                            14Sep</p>
                                                    </td>
                                                    <td className="status">
                                                                                        <span
                                                                                            className="badge bg-secondary-subtle text-secondary fs-14">Inactive</span>
                                                    </td>
                                                    <td className="action">
                                                        <div
                                                            className="d-flex align-items-center gap-3">
                                                            <div
                                                                className="form-check form-switch toggle">
                                                                <input
                                                                    className="form-check-input code-switcher"
                                                                    type="checkbox"
                                                                    id="base-class"/>
                                                            </div>
                                                            <div
                                                                className="avatar-xxs flex-shrink-0 mb-1">
                                                                                                <span
                                                                                                    className="avatar-title bg-primary-subtle rounded fs-18 cursor-pointer">
                                                                                                    <i
                                                                                                        className="bx bx-edit text-primary"></i>
                                                                                                </span>
                                                            </div>
                                                            <div
                                                                className="avatar-xxs flex-shrink-0 mb-1">
                                                                                                <span
                                                                                                    className="avatar-title bg-danger-subtle rounded fs-18 cursor-pointer">
                                                                                                    <i
                                                                                                        className="bx bx-trash text-danger"></i>
                                                                                                </span>
                                                            </div>
                                                        </div>
                                                    </td>
                                                </tr>
                                                {/*end tr */}
                                                <tr>
                                                    <td className="date">09 Sep 2024</td>
                                                    <td className="id">
                                                        #4567987576
                                                    </td>
                                                    <td className="amount">2,3467$</td>
                                                    <td className="currency">
                                                        <div
                                                            className="d-flex align-items-center">
                                                            <div
                                                                className="flex-shrink-0 me-2">
                                                                <img
                                                                    src={bitcionImg}
                                                                    alt="bitcoin"
                                                                    draggable="false"
                                                                    className="avatar-xxs rounded-circle material-shadow position-relative"/>
                                                            </div>
                                                            <div
                                                                className="flex-grow-1 text-primary">
                                                                ETH
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td className="repeat">
                                                        <p className="text-primary mb-0">
                                                            Weekly</p>
                                                        <p className="mb-0">On Tuesday,
                                                            14Sep</p>
                                                    </td>
                                                    <td className="status">
                                                                                        <span
                                                                                            className="badge bg-success-subtle text-success fs-14">Active</span>
                                                    </td>
                                                    <td className="action">
                                                        <div
                                                            className="d-flex align-items-center gap-3">
                                                            <div
                                                                className="form-check form-switch toggle">
                                                                <input
                                                                    className="form-check-input code-switcher"
                                                                    type="checkbox"
                                                                    id="base-class"
                                                                    checked/>
                                                            </div>
                                                            <div
                                                                className="avatar-xxs flex-shrink-0 mb-1">
                                                                                                <span
                                                                                                    className="avatar-title bg-primary-subtle rounded fs-18 cursor-pointer">
                                                                                                    <i
                                                                                                        className="bx bx-edit text-primary"></i>
                                                                                                </span>
                                                            </div>
                                                            <div
                                                                className="avatar-xxs flex-shrink-0 mb-1">
                                                                                                <span
                                                                                                    className="avatar-title bg-danger-subtle rounded fs-18 cursor-pointer">
                                                                                                    <i
                                                                                                        className="bx bx-trash text-danger"></i>
                                                                                                </span>
                                                            </div>
                                                        </div>
                                                    </td>
                                                </tr>
                                                {/*end tr */}
                                                <tr>
                                                    <td className="date">09 Sep 2024</td>
                                                    <td className="id">
                                                        #4567987576
                                                    </td>
                                                    <td className="amount">2,3467$</td>
                                                    <td className="currency">
                                                        <div
                                                            className="d-flex align-items-center">
                                                            <div
                                                                className="flex-shrink-0 me-2">
                                                                <img
                                                                    src={bitcionImg}
                                                                    alt="bitcoin"
                                                                    draggable="false"
                                                                    className="avatar-xxs rounded-circle material-shadow position-relative"/>
                                                            </div>
                                                            <div
                                                                className="flex-grow-1 text-primary">
                                                                ETH
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td className="repeat">
                                                        <p className="text-primary mb-0">
                                                            Weekly</p>
                                                        <p className="mb-0">On Tuesday,
                                                            14Sep</p>
                                                    </td>
                                                    <td className="status">
                                                                                        <span
                                                                                            className="badge bg-success-subtle text-success fs-14">Active</span>
                                                    </td>
                                                    <td className="action">
                                                        <div
                                                            className="d-flex align-items-center gap-3">
                                                            <div
                                                                className="form-check form-switch toggle">
                                                                <input
                                                                    className="form-check-input code-switcher"
                                                                    type="checkbox"
                                                                    id="base-class"
                                                                    checked/>
                                                            </div>
                                                            <div
                                                                className="avatar-xxs flex-shrink-0 mb-1">
                                                                                                <span
                                                                                                    className="avatar-title bg-primary-subtle rounded fs-18 cursor-pointer">
                                                                                                    <i
                                                                                                        className="bx bx-edit text-primary"></i>
                                                                                                </span>
                                                            </div>
                                                            <div
                                                                className="avatar-xxs flex-shrink-0 mb-1">
                                                                                                <span
                                                                                                    className="avatar-title bg-danger-subtle rounded fs-18 cursor-pointer">
                                                                                                    <i
                                                                                                        className="bx bx-trash text-danger"></i>
                                                                                                </span>
                                                            </div>
                                                        </div>
                                                    </td>
                                                </tr>
                                                {/*end tr */}
                                                </tbody>
                                            </table>
                                        </div>
                                    </div>
                                    {/*end card body*/}
                                </div>
                                {/*end card*/}
                            </div>
                            {/*end tab pane */}
                        </div>
                        {/*Tab panes */}
                    </div>
                    {/*end col */}
                </div>
                {/*end row */}
            </div>
        </div>
    );
};

export default PaymentDetail;