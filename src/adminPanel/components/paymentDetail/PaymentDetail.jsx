import React from 'react';
import "./paymentDetail.css"
import bitcoinImg from "../../assets/images/icons/bitcoin.svg";

const PaymentDetail = () => {
    return (
        <div className="col-xl-12">
            <div className="table-wrapper" id="tableContainer">
                <div className="row mb-4 align-items-center">
                    <div className="col-sm-5">
                        <div>
                            <h4 className="fs-24 fw-bold mb-3 mb-sm-0">Payment Details</h4>
                        </div>
                    </div>
                    {/*end col*/}
                    <div className="col-sm-7">
                        <div className="d-flex flex-wrap justify-content-sm-end gap-md-2">
                            <div className="col-md-auto col-12">
                                <button
                                    className="btn btn-primary btn-animation waves-effect waves-light w-100"
                                    data-bs-toggle="modal" data-bs-target="#createModal">
                                    <i className="ri-add-line align-middle"></i>
                                    Create Invoice
                                </button>
                            </div>
                            {/*end col */}
                        </div>
                    </div>
                    {/*end col*/}
                </div>
                {/*end row */}
                <div className="row mb-4 align-items-center">
                    <div className="col-lg-6 pe-0 mb-4 mb-lg-0">
                        {/*Nav tabs */}
                        <ul className="nav nav-tabs-custom payment-tabs border-bottom-0"
                            role="tablist">
                            <li className="nav-item">
                                <a className="nav-link active fw-semibold"
                                   data-bs-toggle="tab"
                                   href="#productnav-all" role="tab">
                                    All Invoice
                                </a>
                            </li>
                            <li className="nav-item">
                                <a className="nav-link fw-semibold" data-bs-toggle="tab"
                                   href="#productnav-paid" role="tab">
                                    Paid
                                    <span
                                        className="badge bg-success-subtle text-success align-middle ms-1">45</span>
                                </a>
                            </li>
                            <li className="nav-item">
                                <a className="nav-link fw-semibold" data-bs-toggle="tab"
                                   href="#productnav-unpaid" role="tab">
                                    Unpaid
                                    <span
                                        className="badge bg-danger-subtle text-danger align-middle ms-1">45</span>
                                </a>
                            </li>
                            <li className="nav-item">
                                <a className="nav-link fw-semibold" data-bs-toggle="tab"
                                   href="#productnav-pending" role="tab">
                                    Pending
                                    <span
                                        className="badge bg-secondary-subtle text-secondary align-middle ms-1">45</span>
                                </a>
                            </li>
                            <li className="nav-item">
                                <a className="nav-link fw-semibold" data-bs-toggle="tab"
                                   href="#productnav-overdue" role="tab">
                                    Overdue
                                    <span
                                        className="badge bg-warning-subtle text-warning align-middle ms-1">45</span>
                                </a>
                            </li>
                        </ul>
                    </div>
                    {/*end col*/}
                    <div className="col-lg-6">
                        <div className="d-flex flex-wrap justify-content-sm-end">
                            <div
                                className="col-lg-6 col-md-8 col-12 search-box mb-3 mb-sm-0 pe-sm-2">
                                <input type="text" className="form-control search"
                                       id="searchField"
                                       onKeyUp="filterTables()"
                                       placeholder="Search anything here...."/>
                                <i className="ri-search-line search-icon"></i>
                            </div>
                            {/*end col*/}
                            <div className="col-lg-auto col-md-2 col-6 pe-2 pe-sm-0">
                                <button
                                    className="btn btn-primary waves-effect waves-light w-100">
                                    <i className="las la-download align-middle"></i>
                                    Download
                                </button>
                            </div>
                            {/*end col*/}
                            <div className="col-lg-auto col-md-2 col-6 ps-2">
                                <button
                                    className="btn btn-outline-secondary waves-effect waves-light w-100">
                                    <i className="ri-filter-3-fill align-middle"></i>
                                    Filter
                                </button>
                            </div>
                            {/*end col*/}
                        </div>
                    </div>
                    {/*end col*/}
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
                            {/*end col*/}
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
                            {/*end col*/}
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
                            {/*end col*/}
                            <div className="col-lg-3 mb-3 mb-sm-0">
                                <select className="js-example-basic-single"
                                        name="select-status">
                                    <option selected>Select Status</option>
                                    <option value="completed">Completed</option>
                                    <option value="failed">Failed</option>
                                    <option value="pending">Pending</option>
                                </select>
                            </div>
                            {/*end col*/}
                        </div>
                    </div>
                    {/*end col*/}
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
                    {/*end col*/}
                </div>
                {/*end row */}
                <div className="row">
                    <div className="col-xl-12">
                        <div className="tab-content text-muted">
                            <div className="tab-pane active" id="productnav-all"
                                 role="tabpanel">
                                {/*card */}
                                <div className="card">
                                    <div className="card-body">
                                        <div className="table-responsive table-card mb-1">
                                            <table
                                                className="table table-borderless table-centered align-middle table-nowrap mb-0"
                                                id="tableAllInvoice">
                                                <thead className="table-light">
                                                <tr>
                                                    <th scope="col">Payment ID</th>
                                                    <th scope="col">Title</th>
                                                    <th scope="col">Amount</th>
                                                    <th scope="col">Currency</th>
                                                    <th scope="col">Created at</th>
                                                    <th scope="col">Status</th>
                                                    <th scope="col">Action</th>
                                                </tr>
                                                </thead>
                                                <tbody className="list">
                                                <tr>
                                                    <td className="id">
                                                                                        <span className="cursor-pointer"
                                                                                              data-bs-toggle="modal"
                                                                                              data-bs-target="#qrcodeModal">
                                                                                            #4567987576
                                                                                        </span>
                                                    </td>
                                                    <td className="title">A short tittle
                                                    </td>
                                                    <td className="amount">2,3467$</td>
                                                    <td className="currency">
                                                        <div
                                                            className="d-flex align-items-center">
                                                            <div
                                                                className="flex-shrink-0 me-2">
                                                                <img
                                                                    src={bitcoinImg}
                                                                    alt="bitcoin logo"
                                                                    draggable="false"
                                                                    className="avatar-xxs rounded-circle material-shadow position-relative"/>
                                                            </div>
                                                            <div
                                                                className="flex-grow-1 text-primary">
                                                                USD
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td className="created-at">09 Sep 2024
                                                    </td>
                                                    <td className="status">
                                                                                        <span
                                                                                            className="badge bg-success-subtle text-success fs-14">Paid</span>
                                                    </td>
                                                    <td className="action">
                                                        <div
                                                            className="avatar-xxs flex-shrink-0 mb-1">
                                                                                            <span
                                                                                                className="avatar-title bg-primary-subtle rounded fs-18 cursor-pointer"
                                                                                                data-bs-toggle="modal"
                                                                                                data-bs-target="#paidDetailModal">
                                                                                                <i
                                                                                                    className="ri-eye-line text-primary"></i>
                                                                                            </span>
                                                        </div>
                                                    </td>
                                                </tr>
                                                {/*end tr */}
                                                <tr>
                                                    <td className="id">#4567987576</td>
                                                    <td className="title">A short tittle
                                                    </td>
                                                    <td className="amount">2,3467$</td>
                                                    <td className="currency">
                                                        <div
                                                            className="d-flex align-items-center">
                                                            <div
                                                                className="flex-shrink-0 me-2">
                                                                <img
                                                                    src={bitcoinImg}
                                                                    alt="bitcoin logo"
                                                                    draggable="false"
                                                                    className="avatar-xxs rounded-circle material-shadow position-relative"/>
                                                            </div>
                                                            <div
                                                                className="flex-grow-1 text-primary">
                                                                BTC
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td className="created-at">09 Sep 2024
                                                    </td>
                                                    <td className="status">
                                                                                        <span
                                                                                            className="badge bg-danger-subtle text-danger fs-14">Unpaid</span>
                                                    </td>
                                                    <td className="action">
                                                        <div
                                                            className="avatar-xxs flex-shrink-0 mb-1">
                                                                                            <span
                                                                                                className="avatar-title bg-primary-subtle rounded fs-18 cursor-pointer"
                                                                                                data-bs-toggle="modal"
                                                                                                data-bs-target="#unpaidDetailModal">
                                                                                                <i
                                                                                                    className="ri-eye-line text-primary"></i>
                                                                                            </span>
                                                        </div>
                                                    </td>
                                                </tr>
                                                {/*end tr */}
                                                <tr>
                                                    <td className="id">#4567987576</td>
                                                    <td className="title">A short tittle
                                                    </td>
                                                    <td className="amount">2,3467$</td>
                                                    <td className="currency">
                                                        <div
                                                            className="d-flex align-items-center">
                                                            <div
                                                                className="flex-shrink-0 me-2">
                                                                <img
                                                                    src={bitcoinImg}
                                                                    alt="bitcoin logo"
                                                                    draggable="false"
                                                                    className="avatar-xxs rounded-circle material-shadow position-relative"/>
                                                            </div>
                                                            <div
                                                                className="flex-grow-1 text-primary">
                                                                BTC
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td className="created-at">09 Sep 2024
                                                    </td>
                                                    <td className="status">
                                                                                        <span
                                                                                            className="badge bg-secondary-subtle text-secondary fs-14">Pending</span>
                                                    </td>
                                                    <td className="action">
                                                        <div
                                                            className="avatar-xxs flex-shrink-0 mb-1">
                                                                                            <span
                                                                                                className="avatar-title bg-primary-subtle rounded fs-18 cursor-pointer">
                                                                                                <i
                                                                                                    className="ri-eye-line text-primary"></i>
                                                                                            </span>
                                                        </div>
                                                    </td>
                                                </tr>
                                                {/*end tr */}
                                                <tr>
                                                    <td className="id">#4567987576</td>
                                                    <td className="title">A short tittle
                                                    </td>
                                                    <td className="amount">2,3467$</td>
                                                    <td className="currency">
                                                        <div
                                                            className="d-flex align-items-center">
                                                            <div
                                                                className="flex-shrink-0 me-2">
                                                                <img
                                                                    src={bitcoinImg}
                                                                    alt="bitcoin logo"
                                                                    draggable="false"
                                                                    className="avatar-xxs rounded-circle material-shadow position-relative"/>
                                                            </div>
                                                            <div
                                                                className="flex-grow-1 text-primary">
                                                                BTC
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td className="created-at">09 Sep 2024
                                                    </td>
                                                    <td className="status">
                                                                                        <span
                                                                                            className="badge bg-danger-subtle text-danger fs-14">Unpaid</span>
                                                    </td>
                                                    <td className="action">
                                                        <div
                                                            className="avatar-xxs flex-shrink-0 mb-1">
                                                                                            <span
                                                                                                className="avatar-title bg-primary-subtle rounded fs-18 cursor-pointer"
                                                                                                data-bs-toggle="modal"
                                                                                                data-bs-target="#unpaidDetailModal">
                                                                                                <i
                                                                                                    className="ri-eye-line text-primary"></i>
                                                                                            </span>
                                                        </div>
                                                    </td>
                                                </tr>
                                                {/*end tr */}
                                                <tr>
                                                    <td className="id">#4567987576</td>
                                                    <td className="title">A short tittle
                                                    </td>
                                                    <td className="amount">2,3467$</td>
                                                    <td className="currency">
                                                        <div
                                                            className="d-flex align-items-center">
                                                            <div
                                                                className="flex-shrink-0 me-2">
                                                                <img
                                                                    src={bitcoinImg}
                                                                    alt="bitcoin logo"
                                                                    draggable="false"
                                                                    className="avatar-xxs rounded-circle material-shadow position-relative"/>
                                                            </div>
                                                            <div
                                                                className="flex-grow-1 text-primary">
                                                                ETH
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td className="created-at">09 Sep 2024
                                                    </td>
                                                    <td className="status">
                                                                                        <span
                                                                                            className="badge bg-warning-subtle text-warning fs-14">Overdue</span>
                                                    </td>
                                                    <td className="action">
                                                        <div
                                                            className="avatar-xxs flex-shrink-0 mb-1">
                                                                                            <span
                                                                                                className="avatar-title bg-primary-subtle rounded fs-18 cursor-pointer">
                                                                                                <i
                                                                                                    className="ri-eye-line text-primary"></i>
                                                                                            </span>
                                                        </div>
                                                    </td>
                                                </tr>
                                                {/*end tr */}
                                                <tr>
                                                    <td className="id">#4567987576</td>
                                                    <td className="title">A short tittle
                                                    </td>
                                                    <td className="amount">2,3467$</td>
                                                    <td className="currency">
                                                        <div
                                                            className="d-flex align-items-center">
                                                            <div
                                                                className="flex-shrink-0 me-2">
                                                                <img
                                                                    src={bitcoinImg}
                                                                    alt="bitcoin logo"
                                                                    draggable="false"
                                                                    className="avatar-xxs rounded-circle material-shadow position-relative"/>
                                                            </div>
                                                            <div
                                                                className="flex-grow-1 text-primary">
                                                                ETH
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td className="created-at">09 Sep 2024
                                                    </td>
                                                    <td className="status">
                                                                                        <span
                                                                                            className="badge bg-success-subtle text-success fs-14">Paid</span>
                                                    </td>
                                                    <td className="action">
                                                        <div
                                                            className="avatar-xxs flex-shrink-0 mb-1">
                                                                                            <span
                                                                                                className="avatar-title bg-primary-subtle rounded fs-18 cursor-pointer"
                                                                                                data-bs-toggle="modal"
                                                                                                data-bs-target="#paidDetailModal">
                                                                                                <i
                                                                                                    className="ri-eye-line text-primary"></i>
                                                                                            </span>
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

                            <div className="tab-pane" id="productnav-paid" role="tabpanel">
                                {/*card */}
                                <div className="card">
                                    <div className="card-body">
                                        <div className="table-responsive table-card mb-1">
                                            <table
                                                className="table table-borderless table-centered align-middle table-nowrap mb-0"
                                                id="tablePaidInvoice">
                                                <thead className="table-light">
                                                <tr>
                                                    <th scope="col">Payment ID</th>
                                                    <th scope="col">Title</th>
                                                    <th scope="col">Amount</th>
                                                    <th scope="col">Currency</th>
                                                    <th scope="col">Created at</th>
                                                    <th scope="col">Status</th>
                                                    <th scope="col">Action</th>
                                                </tr>
                                                </thead>
                                                <tbody className="list">
                                                <tr>
                                                    <td className="id">#4567987576</td>
                                                    <td className="title">A short tittle
                                                    </td>
                                                    <td className="amount">2,3467$</td>
                                                    <td className="currency">
                                                        <div
                                                            className="d-flex align-items-center">
                                                            <div
                                                                className="flex-shrink-0 me-2">
                                                                <img
                                                                    src={bitcoinImg}
                                                                    alt="bitcoin logo"
                                                                    draggable="false"
                                                                    className="avatar-xxs rounded-circle material-shadow position-relative"/>
                                                            </div>
                                                            <div
                                                                className="flex-grow-1 text-primary">
                                                                USD
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td className="created-at">09 Sep 2024
                                                    </td>
                                                    <td className="status">
                                                                                        <span
                                                                                            className="badge bg-success-subtle text-success fs-14">Paid</span>
                                                    </td>
                                                    <td className="action">
                                                        <div
                                                            className="avatar-xxs flex-shrink-0 mb-1">
                                                                                            <span
                                                                                                className="avatar-title bg-primary-subtle rounded fs-18 cursor-pointer"
                                                                                                data-bs-toggle="modal"
                                                                                                data-bs-target="#paidDetailModal">
                                                                                                <i
                                                                                                    className="ri-eye-line text-primary"></i>
                                                                                            </span>
                                                        </div>
                                                    </td>
                                                </tr>
                                                {/*end tr */}
                                                <tr>
                                                    <td className="id">#4567987576</td>
                                                    <td className="title">A short tittle
                                                    </td>
                                                    <td className="amount">2,3467$</td>
                                                    <td className="currency">
                                                        <div
                                                            className="d-flex align-items-center">
                                                            <div
                                                                className="flex-shrink-0 me-2">
                                                                <img
                                                                    src={bitcoinImg}
                                                                    alt="bitcoin logo"
                                                                    draggable="false"
                                                                    className="avatar-xxs rounded-circle material-shadow position-relative"/>
                                                            </div>
                                                            <div
                                                                className="flex-grow-1 text-primary">
                                                                ETH
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td className="created-at">09 Sep 2024
                                                    </td>
                                                    <td className="status">
                                                                                        <span
                                                                                            className="badge bg-success-subtle text-success fs-14">Paid</span>
                                                    </td>
                                                    <td className="action">
                                                        <div
                                                            className="avatar-xxs flex-shrink-0 mb-1">
                                                                                            <span
                                                                                                className="avatar-title bg-primary-subtle rounded fs-17 cursor-pointer"
                                                                                                data-bs-toggle="modal"
                                                                                                data-bs-target="#paidDetailModal">
                                                                                                <i
                                                                                                    className="ri-eye-line text-primary"></i>
                                                                                            </span>
                                                        </div>
                                                    </td>
                                                </tr>
                                                {/*end tr */}
                                                <tr>
                                                    <td className="id">#4567987576</td>
                                                    <td className="title">A short tittle
                                                    </td>
                                                    <td className="amount">2,3467$</td>
                                                    <td className="currency">
                                                        <div
                                                            className="d-flex align-items-center">
                                                            <div
                                                                className="flex-shrink-0 me-2">
                                                                <img
                                                                    src={bitcoinImg}
                                                                    alt="bitcoin logo"
                                                                    draggable="false"
                                                                    className="avatar-xxs rounded-circle material-shadow position-relative"/>
                                                            </div>
                                                            <div
                                                                className="flex-grow-1 text-primary">
                                                                ETH
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td className="created-at">09 Sep 2024
                                                    </td>
                                                    <td className="status">
                                                                                        <span
                                                                                            className="badge bg-success-subtle text-success fs-14">Paid</span>
                                                    </td>
                                                    <td className="action">
                                                        <div
                                                            className="avatar-xxs flex-shrink-0 mb-1">
                                                                                            <span
                                                                                                className="avatar-title bg-primary-subtle rounded fs-18 cursor-pointer"
                                                                                                data-bs-toggle="modal"
                                                                                                data-bs-target="#paidDetailModal">
                                                                                                <i
                                                                                                    className="ri-eye-line text-primary"></i>
                                                                                            </span>
                                                        </div>
                                                    </td>
                                                </tr>
                                                {/*end tr */}
                                                <tr>
                                                    <td className="id">#4567987576</td>
                                                    <td className="title">A short tittle
                                                    </td>
                                                    <td className="amount">2,3467$</td>
                                                    <td className="currency">
                                                        <div
                                                            className="d-flex align-items-center">
                                                            <div
                                                                className="flex-shrink-0 me-2">
                                                                <img
                                                                    src={bitcoinImg}
                                                                    alt="bitcoin logo"
                                                                    draggable="false"
                                                                    className="avatar-xxs rounded-circle material-shadow position-relative"/>
                                                            </div>
                                                            <div
                                                                className="flex-grow-1 text-primary">
                                                                BTC
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td className="created-at">09 Sep 2024
                                                    </td>
                                                    <td className="status">
                                                                                        <span
                                                                                            className="badge bg-success-subtle text-success fs-14">Paid</span>
                                                    </td>
                                                    <td className="action">
                                                        <div
                                                            className="avatar-xxs flex-shrink-0 mb-1">
                                                                                            <span
                                                                                                className="avatar-title bg-primary-subtle rounded fs-18 cursor-pointer"
                                                                                                data-bs-toggle="modal"
                                                                                                data-bs-target="#paidDetailModal">
                                                                                                <i
                                                                                                    className="ri-eye-line text-primary"></i>
                                                                                            </span>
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

                            <div className="tab-pane" id="productnav-unpaid"
                                 role="tabpanel">
                                {/*card */}
                                <div className="card">
                                    <div className="card-body">
                                        <div className="table-responsive table-card mb-1">
                                            <table
                                                className="table table-borderless table-centered align-middle table-nowrap mb-0"
                                                id="tableUnpaidInvoice">
                                                <thead className="table-light">
                                                <tr>
                                                    <th scope="col">Payment ID</th>
                                                    <th scope="col">Title</th>
                                                    <th scope="col">Amount</th>
                                                    <th scope="col">Currency</th>
                                                    <th scope="col">Created at</th>
                                                    <th scope="col">Status</th>
                                                    <th scope="col">Action</th>
                                                </tr>
                                                </thead>
                                                <tbody className="list">
                                                <tr>
                                                    <td className="id">#4567987576</td>
                                                    <td className="title">A short tittle
                                                    </td>
                                                    <td className="amount">2,3467$</td>
                                                    <td className="currency">
                                                        <div
                                                            className="d-flex align-items-center">
                                                            <div
                                                                className="flex-shrink-0 me-2">
                                                                <img
                                                                    src={bitcoinImg}
                                                                    alt="bitcoin logo"
                                                                    draggable="false"
                                                                    className="avatar-xxs rounded-circle material-shadow position-relative"/>
                                                            </div>
                                                            <div
                                                                className="flex-grow-1 text-primary">
                                                                USD
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td className="created-at">09 Sep 2024
                                                    </td>
                                                    <td className="status">
                                                                                        <span
                                                                                            className="badge bg-danger-subtle text-danger fs-14">Unpaid</span>
                                                    </td>
                                                    <td className="action">
                                                        <div
                                                            className="avatar-xxs flex-shrink-0 mb-1">
                                                                                            <span
                                                                                                className="avatar-title bg-primary-subtle rounded fs-18 cursor-pointer"
                                                                                                data-bs-toggle="modal"
                                                                                                data-bs-target="#unpaidDetailModal">
                                                                                                <i
                                                                                                    className="ri-eye-line text-primary"></i>
                                                                                            </span>
                                                        </div>
                                                    </td>
                                                </tr>
                                                {/*end tr */}
                                                <tr>
                                                    <td className="id">#4567987576</td>
                                                    <td className="title">A short tittle
                                                    </td>
                                                    <td className="amount">2,3467$</td>
                                                    <td className="currency">
                                                        <div
                                                            className="d-flex align-items-center">
                                                            <div
                                                                className="flex-shrink-0 me-2">
                                                                <img
                                                                    src={bitcoinImg}
                                                                    alt="bitcoin logo"
                                                                    draggable="false"
                                                                    className="avatar-xxs rounded-circle material-shadow position-relative"/>
                                                            </div>
                                                            <div
                                                                className="flex-grow-1 text-primary">
                                                                USD
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td className="created-at">09 Sep 2024
                                                    </td>
                                                    <td className="status">
                                                                                        <span
                                                                                            className="badge bg-danger-subtle text-danger fs-14">Unpaid</span>
                                                    </td>
                                                    <td className="action">
                                                        <div
                                                            className="avatar-xxs flex-shrink-0 mb-1">
                                                                                            <span
                                                                                                className="avatar-title bg-primary-subtle rounded fs-18 cursor-pointer"
                                                                                                data-bs-toggle="modal"
                                                                                                data-bs-target="#unpaidDetailModal">
                                                                                                <i
                                                                                                    className="ri-eye-line text-primary"></i>
                                                                                            </span>
                                                        </div>
                                                    </td>
                                                </tr>
                                                {/*end tr */}
                                                <tr>
                                                    <td className="id">#4567987576</td>
                                                    <td className="title">A short tittle
                                                    </td>
                                                    <td className="amount">2,3467$</td>
                                                    <td className="currency">
                                                        <div
                                                            className="d-flex align-items-center">
                                                            <div
                                                                className="flex-shrink-0 me-2">
                                                                <img
                                                                    src={bitcoinImg}
                                                                    alt="bitcoin logo"
                                                                    draggable="false"
                                                                    className="avatar-xxs rounded-circle material-shadow position-relative"/>
                                                            </div>
                                                            <div
                                                                className="flex-grow-1 text-primary">
                                                                USD
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td className="created-at">09 Sep 2024
                                                    </td>
                                                    <td className="status">
                                                                                        <span
                                                                                            className="badge bg-danger-subtle text-danger fs-14">Unpaid</span>
                                                    </td>
                                                    <td className="action">
                                                        <div
                                                            className="avatar-xxs flex-shrink-0 mb-1">
                                                                                            <span
                                                                                                className="avatar-title bg-primary-subtle rounded fs-18 cursor-pointer"
                                                                                                data-bs-toggle="modal"
                                                                                                data-bs-target="#unpaidDetailModal">
                                                                                                <i
                                                                                                    className="ri-eye-line text-primary"></i>
                                                                                            </span>
                                                        </div>
                                                    </td>
                                                </tr>
                                                {/*end tr */}
                                                <tr>
                                                    <td className="id">#4567987576</td>
                                                    <td className="title">A short tittle
                                                    </td>
                                                    <td className="amount">2,3467$</td>
                                                    <td className="currency">
                                                        <div
                                                            className="d-flex align-items-center">
                                                            <div
                                                                className="flex-shrink-0 me-2">
                                                                <img
                                                                    src={bitcoinImg}
                                                                    alt="bitcoin logo"
                                                                    draggable="false"
                                                                    className="avatar-xxs rounded-circle material-shadow position-relative"/>
                                                            </div>
                                                            <div
                                                                className="flex-grow-1 text-primary">
                                                                USD
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td className="created-at">09 Sep 2024
                                                    </td>
                                                    <td className="status">
                                                                                        <span
                                                                                            className="badge bg-danger-subtle text-danger fs-14">Unpaid</span>
                                                    </td>
                                                    <td className="action">
                                                        <div
                                                            className="avatar-xxs flex-shrink-0 mb-1">
                                                                                            <span
                                                                                                className="avatar-title bg-primary-subtle rounded fs-18 cursor-pointer"
                                                                                                data-bs-toggle="modal"
                                                                                                data-bs-target="#unpaidDetailModal">
                                                                                                <i
                                                                                                    className="ri-eye-line text-primary"></i>
                                                                                            </span>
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

                            <div className="tab-pane" id="productnav-pending"
                                 role="tabpanel">
                                {/*card */}
                                <div className="card">
                                    <div className="card-body">
                                        <div className="table-responsive table-card mb-1">
                                            <table
                                                className="table table-borderless table-centered align-middle table-nowrap mb-0"
                                                id="tablependingInvoice">
                                                <thead className="table-light">
                                                <tr>
                                                    <th scope="col">Payment ID</th>
                                                    <th scope="col">Title</th>
                                                    <th scope="col">Amount</th>
                                                    <th scope="col">Currency</th>
                                                    <th scope="col">Created at</th>
                                                    <th scope="col">Status</th>
                                                    <th scope="col">Action</th>
                                                </tr>
                                                </thead>
                                                <tbody className="list">
                                                <tr>
                                                    <td className="id">#4567987576</td>
                                                    <td className="title">A short tittle
                                                    </td>
                                                    <td className="amount">2,3467$</td>
                                                    <td className="currency">
                                                        <div
                                                            className="d-flex align-items-center">
                                                            <div
                                                                className="flex-shrink-0 me-2">
                                                                <img
                                                                    src={bitcoinImg}
                                                                    alt="bitcoin logo"
                                                                    draggable="false"
                                                                    className="avatar-xxs rounded-circle material-shadow position-relative"/>
                                                            </div>
                                                            <div
                                                                className="flex-grow-1 text-primary">
                                                                USD
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td className="created-at">09 Sep 2024
                                                    </td>
                                                    <td className="status">
                                                                                        <span
                                                                                            className="badge bg-secondary-subtle text-secondary fs-14">Pending</span>
                                                    </td>
                                                    <td className="action">
                                                        <div
                                                            className="avatar-xxs flex-shrink-0 mb-1">
                                                                                            <span
                                                                                                className="avatar-title bg-primary-subtle rounded fs-18 cursor-pointer">
                                                                                                <i
                                                                                                    className="ri-eye-line text-primary"></i>
                                                                                            </span>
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

                            <div className="tab-pane" id="productnav-overdue"
                                 role="tabpanel">
                                {/*card */}
                                <div className="card">
                                    <div className="card-body">
                                        <div className="table-responsive table-card mb-1">
                                            <table
                                                className="table table-borderless table-centered align-middle table-nowrap mb-0"
                                                id="tableoverdueInvoice">
                                                <thead className="table-light">
                                                <tr>
                                                    <th scope="col">Payment ID</th>
                                                    <th scope="col">Title</th>
                                                    <th scope="col">Amount</th>
                                                    <th scope="col">Currency</th>
                                                    <th scope="col">Created at</th>
                                                    <th scope="col">Status</th>
                                                    <th scope="col">Action</th>
                                                </tr>
                                                </thead>
                                                <tbody className="list">
                                                <tr>
                                                    <td className="id">#4567987576</td>
                                                    <td className="title">A short tittle
                                                    </td>
                                                    <td className="amount">2,3467$</td>
                                                    <td className="currency">
                                                        <div
                                                            className="d-flex align-items-center">
                                                            <div
                                                                className="flex-shrink-0 me-2">
                                                                <img
                                                                    src={bitcoinImg}
                                                                    alt="bitcoin logo"
                                                                    draggable="false"
                                                                    className="avatar-xxs rounded-circle material-shadow position-relative"/>
                                                            </div>
                                                            <div
                                                                className="flex-grow-1 text-primary">
                                                                USD
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td className="created-at">09 Sep 2024
                                                    </td>
                                                    <td className="status">
                                                                                        <span
                                                                                            className="badge bg-warning-subtle text-warning fs-14">Overdue</span>
                                                    </td>
                                                    <td className="action">
                                                        <div
                                                            className="avatar-xxs flex-shrink-0 mb-1">
                                                                                            <span
                                                                                                className="avatar-title bg-primary-subtle rounded fs-18 cursor-pointer">
                                                                                                <i
                                                                                                    className="ri-eye-line text-primary"></i>
                                                                                            </span>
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
                    {/*end col*/}
                </div>
                {/*end row */}
            </div>
        </div>
    );
};

export default PaymentDetail;