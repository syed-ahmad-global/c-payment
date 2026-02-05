import React from 'react';
import "./transactionHistory.css"

const TransactionHistory = () => {
    return (
        <div className="col-xl-12">
            <div className="table-wrapper">
                <div className="row mb-4 align-items-center">
                    <div className="col-sm-5">
                        <div>
                            <h4 className="fs-24 fw-bold mb-3 mb-sm-0">Transaction
                                History</h4>
                        </div>
                    </div>
                    {/*end col */}
                    <div className="col-sm-7">
                        <div className="d-flex flex-wrap justify-content-sm-end gap-md-2">
                            <div
                                className="col-lg-5 col-md-5 col-12 search-box mb-3 mb-sm-0">
                                <input type="text" className="form-control search"
                                       id="searchInput"
                                       placeholder="Search anything here...."/>
                                <i className="ri-search-line search-icon"></i>
                            </div>
                            {/*end col */}
                            <div className="col-md-auto col-6 pe-2 pe-sm-0">
                                <button
                                    className="btn btn-primary waves-effect waves-light w-100">
                                    <i className="las la-download align-middle"></i>
                                    Download
                                </button>
                            </div>
                            {/*end col */}
                            <div className="col-md-auto col-6 ps-2 ps-sm-0">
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
                                        name="select-coin">
                                    <option selected>Select Coin</option>
                                    <option value="btc">BTC</option>
                                    <option value="usd">USD</option>
                                </select>
                            </div>
                            {/*end col */}
                            <div className="col-lg-3 mb-3 mb-sm-0">
                                <select className="js-example-basic-single"
                                        name="transaction-id">
                                    <option selected>Transaction Id</option>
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
                    {/*end col */}
                </div>
                {/*end row */}
                <div className="row">
                    <div className="col-xl-12">
                        <div className="card">
                            <div className="card-body">
                                <div className="table-responsive table-card mb-1">
                                    <table
                                        className="table table-borderless table-centered align-middle table-nowrap mb-0"
                                        id="dataTable">
                                        <thead className="table-light">
                                        <tr>
                                            <th scope="col">Transaction ID</th>
                                            <th scope="col">Coins</th>
                                            <th scope="col">Amount</th>
                                            <th scope="col">Fees</th>
                                            <th scope="col">Exchanged</th>
                                            <th scope="col">Date/Time</th>
                                            <th scope="col">Status</th>
                                        </tr>
                                        </thead>
                                        <tbody className="list">
                                        <tr>
                                            <td className="id">458975432</td>
                                            <td className="coin">BTC / USD</td>
                                            <td className="amount">0.00045</td>
                                            <td className="fee">0.0000033</td>
                                            <td className="exchanged">
                                                <span className="text-primary">234.78</span>
                                            </td>
                                            <td className="date">11:08 09 Sep 2024</td>
                                            <td className="status">
                                                                                <span
                                                                                    className="badge bg-success-subtle text-success fs-14">Completed</span>
                                            </td>
                                        </tr>
                                        {/*end tr */}
                                        <tr>
                                            <td className="id">458975432</td>
                                            <td className="coin">BTC / USD</td>
                                            <td className="amount">0.00045</td>
                                            <td className="fee">0.0000033</td>
                                            <td className="exchanged">
                                                <span className="text-primary">234.78</span>
                                            </td>
                                            <td className="date">11:08 09 Sep 2024</td>
                                            <td className="status">
                                                                                <span
                                                                                    className="badge bg-danger-subtle text-danger fs-14">Failed</span>
                                            </td>
                                        </tr>
                                        {/*end tr */}
                                        <tr>
                                            <td className="id">458975432</td>
                                            <td className="coin">BTC / USD</td>
                                            <td className="amount">0.00045</td>
                                            <td className="fee">0.0000033</td>
                                            <td className="exchanged">
                                                <span className="text-primary">234.78</span>
                                            </td>
                                            <td className="date">11:08 09 Sep 2024</td>
                                            <td className="status">
                                                                                <span
                                                                                    className="badge bg-secondary-subtle text-secondary fs-14">Pending</span>
                                            </td>
                                        </tr>
                                        {/*end tr */}
                                        <tr>
                                            <td className="id">458975432</td>
                                            <td className="coin">BTC / USD</td>
                                            <td className="amount">0.00045</td>
                                            <td className="fee">0.0000033</td>
                                            <td className="exchanged">
                                                <span className="text-primary">234.78</span>
                                            </td>
                                            <td className="date">11:08 09 Sep 2024</td>
                                            <td className="status">
                                                                                <span
                                                                                    className="badge bg-danger-subtle text-danger fs-14">Cancelled</span>
                                            </td>
                                        </tr>
                                        {/*end tr */}
                                        <tr>
                                            <td className="id">458975432</td>
                                            <td className="coin">BTC / USD</td>
                                            <td className="amount">0.00045</td>
                                            <td className="fee">0.0000033</td>
                                            <td className="exchanged">
                                                <span className="text-primary">234.78</span>
                                            </td>
                                            <td className="date">11:08 09 Sep 2024</td>
                                            <td className="status">
                                                                                <span
                                                                                    className="badge bg-success-subtle text-success fs-14">Completed</span>
                                            </td>
                                        </tr>
                                        {/*end tr */}
                                        <tr>
                                            <td className="id">458975432</td>
                                            <td className="coin">BTC / USD</td>
                                            <td className="amount">0.00045</td>
                                            <td className="fee">0.0000033</td>
                                            <td className="exchanged">
                                                <span className="text-primary">234.78</span>
                                            </td>
                                            <td className="date">11:08 09 Sep 2024</td>
                                            <td className="status">
                                                                                <span
                                                                                    className="badge bg-success-subtle text-success fs-14">Completed</span>
                                            </td>
                                        </tr>
                                        {/*end tr */}
                                        <tr>
                                            <td className="id">458975432</td>
                                            <td className="coin">BTC / USD</td>
                                            <td className="amount">0.00045</td>
                                            <td className="fee">0.0000033</td>
                                            <td className="exchanged">
                                                <span className="text-primary">234.78</span>
                                            </td>
                                            <td className="date">11:08 09 Sep 2024</td>
                                            <td className="status">
                                                                                <span
                                                                                    className="badge bg-success-subtle text-success fs-14">Completed</span>
                                            </td>
                                        </tr>
                                        {/*end tr */}
                                        <tr>
                                            <td className="id">458975432</td>
                                            <td className="coin">BTC / USD</td>
                                            <td className="amount">0.00045</td>
                                            <td className="fee">0.0000033</td>
                                            <td className="exchanged">
                                                <span className="text-primary">234.78</span>
                                            </td>
                                            <td className="date">11:08 09 Sep 2024</td>
                                            <td className="status">
                                                                                <span
                                                                                    className="badge bg-danger-subtle text-danger fs-14">Failed</span>
                                            </td>
                                        </tr>
                                        {/*end tr */}
                                        <tr>
                                            <td className="id">458975432</td>
                                            <td className="coin">BTC / USD</td>
                                            <td className="amount">0.00045</td>
                                            <td className="fee">0.0000033</td>
                                            <td className="exchanged">
                                                <span className="text-primary">234.78</span>
                                            </td>
                                            <td className="date">11:08 09 Sep 2024</td>
                                            <td className="status">
                                                                                <span
                                                                                    className="badge bg-secondary-subtle text-secondary fs-14">Pending</span>
                                            </td>
                                        </tr>
                                        {/*end tr */}
                                        <tr>
                                            <td className="id">458975432</td>
                                            <td className="coin">BTC / USD</td>
                                            <td className="amount">0.00045</td>
                                            <td className="fee">0.0000033</td>
                                            <td className="exchanged">
                                                <span className="text-primary">234.78</span>
                                            </td>
                                            <td className="date">11:08 09 Sep 2024</td>
                                            <td className="status">
                                                                                <span
                                                                                    className="badge bg-danger-subtle text-danger fs-14">Cancelled</span>
                                            </td>
                                        </tr>
                                        {/*end tr */}
                                        <tr>
                                            <td className="id">458975432</td>
                                            <td className="coin">BTC / USD</td>
                                            <td className="amount">0.00045</td>
                                            <td className="fee">0.0000033</td>
                                            <td className="exchanged">
                                                <span className="text-primary">234.78</span>
                                            </td>
                                            <td className="date">11:08 09 Sep 2024</td>
                                            <td className="status">
                                                                                <span
                                                                                    className="badge bg-success-subtle text-success fs-14">Completed</span>
                                            </td>
                                        </tr>
                                        {/*end tr */}
                                        <tr>
                                            <td className="id">458975432</td>
                                            <td className="coin">BTC / USD</td>
                                            <td className="amount">0.00045</td>
                                            <td className="fee">0.0000033</td>
                                            <td className="exchanged">
                                                <span className="text-primary">234.78</span>
                                            </td>
                                            <td className="date">11:08 09 Sep 2024</td>
                                            <td className="status">
                                                                                <span
                                                                                    className="badge bg-success-subtle text-success fs-14">Completed</span>
                                            </td>
                                        </tr>
                                        {/*end tr */}
                                        <tr>
                                            <td className="id">458975432</td>
                                            <td className="coin">BTC / USD</td>
                                            <td className="amount">0.00045</td>
                                            <td className="fee">0.0000033</td>
                                            <td className="exchanged">
                                                <span className="text-primary">234.78</span>
                                            </td>
                                            <td className="date">11:08 09 Sep 2024</td>
                                            <td className="status">
                                                                                <span
                                                                                    className="badge bg-success-subtle text-success fs-14">Completed</span>
                                            </td>
                                        </tr>
                                        {/*end tr */}
                                        <tr>
                                            <td className="id">458975432</td>
                                            <td className="coin">BTC / USD</td>
                                            <td className="amount">0.00045</td>
                                            <td className="fee">0.0000033</td>
                                            <td className="exchanged">
                                                <span className="text-primary">234.78</span>
                                            </td>
                                            <td className="date">11:08 09 Sep 2024</td>
                                            <td className="status">
                                                                                <span
                                                                                    className="badge bg-danger-subtle text-danger fs-14">Failed</span>
                                            </td>
                                        </tr>
                                        {/*end tr */}
                                        <tr>
                                            <td className="id">458975432</td>
                                            <td className="coin">BTC / USD</td>
                                            <td className="amount">0.00045</td>
                                            <td className="fee">0.0000033</td>
                                            <td className="exchanged">
                                                <span className="text-primary">234.78</span>
                                            </td>
                                            <td className="date">11:08 09 Sep 2024</td>
                                            <td className="status">
                                                                                <span
                                                                                    className="badge bg-secondary-subtle text-secondary fs-14">Pending</span>
                                            </td>
                                        </tr>
                                        {/*end tr */}
                                        <tr>
                                            <td className="id">458975432</td>
                                            <td className="coin">BTC / USD</td>
                                            <td className="amount">0.00045</td>
                                            <td className="fee">0.0000033</td>
                                            <td className="exchanged">
                                                <span className="text-primary">234.78</span>
                                            </td>
                                            <td className="date">11:08 09 Sep 2024</td>
                                            <td className="status">
                                                                                <span
                                                                                    className="badge bg-danger-subtle text-danger fs-14">Cancelled</span>
                                            </td>
                                        </tr>
                                        {/*end tr */}
                                        <tr>
                                            <td className="id">458975432</td>
                                            <td className="coin">BTC / USD</td>
                                            <td className="amount">0.00045</td>
                                            <td className="fee">0.0000033</td>
                                            <td className="exchanged">
                                                <span className="text-primary">234.78</span>
                                            </td>
                                            <td className="date">11:08 09 Sep 2024</td>
                                            <td className="status">
                                                                                <span
                                                                                    className="badge bg-success-subtle text-success fs-14">Completed</span>
                                            </td>
                                        </tr>
                                        {/*end tr */}
                                        <tr>
                                            <td className="id">458975432</td>
                                            <td className="coin">BTC / USD</td>
                                            <td className="amount">0.00045</td>
                                            <td className="fee">0.0000033</td>
                                            <td className="exchanged">
                                                <span className="text-primary">234.78</span>
                                            </td>
                                            <td className="date">11:08 09 Sep 2024</td>
                                            <td className="status">
                                                                                <span
                                                                                    className="badge bg-success-subtle text-success fs-14">Completed</span>
                                            </td>
                                        </tr>
                                        {/*end tr */}
                                        <tr>
                                            <td className="id">458975432</td>
                                            <td className="coin">BTC / USD</td>
                                            <td className="amount">0.00045</td>
                                            <td className="fee">0.0000033</td>
                                            <td className="exchanged">
                                                <span className="text-primary">234.78</span>
                                            </td>
                                            <td className="date">11:08 09 Sep 2024</td>
                                            <td className="status">
                                                                                <span
                                                                                    className="badge bg-success-subtle text-success fs-14">Completed</span>
                                            </td>
                                        </tr>
                                        {/*end tr */}
                                        <tr>
                                            <td className="id">458975432</td>
                                            <td className="coin">BTC / USD</td>
                                            <td className="amount">0.00045</td>
                                            <td className="fee">0.0000033</td>
                                            <td className="exchanged">
                                                <span className="text-primary">234.78</span>
                                            </td>
                                            <td className="date">11:08 09 Sep 2024</td>
                                            <td className="status">
                                                                                <span
                                                                                    className="badge bg-danger-subtle text-danger fs-14">Failed</span>
                                            </td>
                                        </tr>
                                        {/*end tr */}
                                        <tr>
                                            <td className="id">458975432</td>
                                            <td className="coin">BTC / USD</td>
                                            <td className="amount">0.00045</td>
                                            <td className="fee">0.0000033</td>
                                            <td className="exchanged">
                                                <span className="text-primary">234.78</span>
                                            </td>
                                            <td className="date">11:08 09 Sep 2024</td>
                                            <td className="status">
                                                                                <span
                                                                                    className="badge bg-secondary-subtle text-secondary fs-14">Pending</span>
                                            </td>
                                        </tr>
                                        {/*end tr */}
                                        <tr>
                                            <td className="id">458975432</td>
                                            <td className="coin">BTC / USD</td>
                                            <td className="amount">0.00045</td>
                                            <td className="fee">0.0000033</td>
                                            <td className="exchanged">
                                                <span className="text-primary">234.78</span>
                                            </td>
                                            <td className="date">11:08 09 Sep 2024</td>
                                            <td className="status">
                                                                                <span
                                                                                    className="badge bg-danger-subtle text-danger fs-14">Cancelled</span>
                                            </td>
                                        </tr>
                                        {/*end tr */}
                                        <tr>
                                            <td className="id">458975432</td>
                                            <td className="coin">BTC / USD</td>
                                            <td className="amount">0.00045</td>
                                            <td className="fee">0.0000033</td>
                                            <td className="exchanged">
                                                <span className="text-primary">234.78</span>
                                            </td>
                                            <td className="date">11:08 09 Sep 2024</td>
                                            <td className="status">
                                                                                <span
                                                                                    className="badge bg-success-subtle text-success fs-14">Completed</span>
                                            </td>
                                        </tr>
                                        {/*end tr */}
                                        <tr>
                                            <td className="id">458975432</td>
                                            <td className="coin">BTC / USD</td>
                                            <td className="amount">0.00045</td>
                                            <td className="fee">0.0000033</td>
                                            <td className="exchanged">
                                                <span className="text-primary">234.78</span>
                                            </td>
                                            <td className="date">11:08 09 Sep 2024</td>
                                            <td className="status">
                                                                                <span
                                                                                    className="badge bg-success-subtle text-success fs-14">Completed</span>
                                            </td>
                                        </tr>
                                        {/*end tr */}
                                        <tr>
                                            <td className="id">458975432</td>
                                            <td className="coin">BTC / USD</td>
                                            <td className="amount">0.00045</td>
                                            <td className="fee">0.0000033</td>
                                            <td className="exchanged">
                                                <span className="text-primary">234.78</span>
                                            </td>
                                            <td className="date">11:08 09 Sep 2024</td>
                                            <td className="status">
                                                                                <span
                                                                                    className="badge bg-success-subtle text-success fs-14">Completed</span>
                                            </td>
                                        </tr>
                                        {/*end tr */}
                                        <tr>
                                            <td className="id">458975432</td>
                                            <td className="coin">BTC / USD</td>
                                            <td className="amount">0.00045</td>
                                            <td className="fee">0.0000033</td>
                                            <td className="exchanged">
                                                <span className="text-primary">234.78</span>
                                            </td>
                                            <td className="date">11:08 09 Sep 2024</td>
                                            <td className="status">
                                                                                <span
                                                                                    className="badge bg-danger-subtle text-danger fs-14">Failed</span>
                                            </td>
                                        </tr>
                                        {/*end tr */}
                                        <tr>
                                            <td className="id">458975432</td>
                                            <td className="coin">BTC / USD</td>
                                            <td className="amount">0.00045</td>
                                            <td className="fee">0.0000033</td>
                                            <td className="exchanged">
                                                <span className="text-primary">234.78</span>
                                            </td>
                                            <td className="date">11:08 09 Sep 2024</td>
                                            <td className="status">
                                                                                <span
                                                                                    className="badge bg-secondary-subtle text-secondary fs-14">Pending</span>
                                            </td>
                                        </tr>
                                        {/*end tr */}
                                        <tr>
                                            <td className="id">458975432</td>
                                            <td className="coin">BTC / USD</td>
                                            <td className="amount">0.00045</td>
                                            <td className="fee">0.0000033</td>
                                            <td className="exchanged">
                                                <span className="text-primary">234.78</span>
                                            </td>
                                            <td className="date">11:08 09 Sep 2024</td>
                                            <td className="status">
                                                                                <span
                                                                                    className="badge bg-danger-subtle text-danger fs-14">Cancelled</span>
                                            </td>
                                        </tr>
                                        {/*end tr */}
                                        <tr>
                                            <td className="id">458975432</td>
                                            <td className="coin">BTC / USD</td>
                                            <td className="amount">0.00045</td>
                                            <td className="fee">0.0000033</td>
                                            <td className="exchanged">
                                                <span className="text-primary">234.78</span>
                                            </td>
                                            <td className="date">11:08 09 Sep 2024</td>
                                            <td className="status">
                                                                                <span
                                                                                    className="badge bg-success-subtle text-success fs-14">Completed</span>
                                            </td>
                                        </tr>
                                        {/*end tr */}
                                        <tr>
                                            <td className="id">458975432</td>
                                            <td className="coin">BTC / USD</td>
                                            <td className="amount">0.00045</td>
                                            <td className="fee">0.0000033</td>
                                            <td className="exchanged">
                                                <span className="text-primary">234.78</span>
                                            </td>
                                            <td className="date">11:08 09 Sep 2024</td>
                                            <td className="status">
                                                                                <span
                                                                                    className="badge bg-success-subtle text-success fs-14">Completed</span>
                                            </td>
                                        </tr>
                                        {/*end tr */}
                                        <tr>
                                            <td className="id">458975432</td>
                                            <td className="coin">BTC / USD</td>
                                            <td className="amount">0.00045</td>
                                            <td className="fee">0.0000033</td>
                                            <td className="exchanged">
                                                <span className="text-primary">234.78</span>
                                            </td>
                                            <td className="date">11:08 09 Sep 2024</td>
                                            <td className="status">
                                                                                <span
                                                                                    className="badge bg-success-subtle text-success fs-14">Completed</span>
                                            </td>
                                        </tr>
                                        {/*end tr */}
                                        <tr>
                                            <td className="id">458975432</td>
                                            <td className="coin">BTC / USD</td>
                                            <td className="amount">0.00045</td>
                                            <td className="fee">0.0000033</td>
                                            <td className="exchanged">
                                                <span className="text-primary">234.78</span>
                                            </td>
                                            <td className="date">11:08 09 Sep 2024</td>
                                            <td className="status">
                                                                                <span
                                                                                    className="badge bg-danger-subtle text-danger fs-14">Failed</span>
                                            </td>
                                        </tr>
                                        {/*end tr */}
                                        <tr>
                                            <td className="id">458975432</td>
                                            <td className="coin">BTC / USD</td>
                                            <td className="amount">0.00045</td>
                                            <td className="fee">0.0000033</td>
                                            <td className="exchanged">
                                                <span className="text-primary">234.78</span>
                                            </td>
                                            <td className="date">11:08 09 Sep 2024</td>
                                            <td className="status">
                                                                                <span
                                                                                    className="badge bg-secondary-subtle text-secondary fs-14">Pending</span>
                                            </td>
                                        </tr>
                                        {/*end tr */}
                                        <tr>
                                            <td className="id">458975432</td>
                                            <td className="coin">BTC / USD</td>
                                            <td className="amount">0.00045</td>
                                            <td className="fee">0.0000033</td>
                                            <td className="exchanged">
                                                <span className="text-primary">234.78</span>
                                            </td>
                                            <td className="date">11:08 09 Sep 2024</td>
                                            <td className="status">
                                                                                <span
                                                                                    className="badge bg-danger-subtle text-danger fs-14">Cancelled</span>
                                            </td>
                                        </tr>
                                        {/*end tr */}
                                        <tr>
                                            <td className="id">458975432</td>
                                            <td className="coin">BTC / USD</td>
                                            <td className="amount">0.00045</td>
                                            <td className="fee">0.0000033</td>
                                            <td className="exchanged">
                                                <span className="text-primary">234.78</span>
                                            </td>
                                            <td className="date">11:08 09 Sep 2024</td>
                                            <td className="status">
                                                                                <span
                                                                                    className="badge bg-success-subtle text-success fs-14">Completed</span>
                                            </td>
                                        </tr>
                                        {/*end tr */}
                                        <tr>
                                            <td className="id">458975432</td>
                                            <td className="coin">BTC / USD</td>
                                            <td className="amount">0.00045</td>
                                            <td className="fee">0.0000033</td>
                                            <td className="exchanged">
                                                <span className="text-primary">234.78</span>
                                            </td>
                                            <td className="date">11:08 09 Sep 2024</td>
                                            <td className="status">
                                                                                <span
                                                                                    className="badge bg-success-subtle text-success fs-14">Completed</span>
                                            </td>
                                        </tr>
                                        {/*end tr */}
                                        </tbody>
                                    </table>
                                    <div className="noresult mb-4"
                                         style={{display: 'none'}}>
                                        <div className="text-center">
                                            <lord-icon
                                                src="https://cdn.lordicon.com/msoeawqm.json"
                                                trigger="loop"
                                                colors="primary:#121331,secondary:#08a88a"
                                                style={{width: "75px", height: "75px"}}>
                                            </lord-icon>
                                            <h5 className="mt-2">Sorry! No Result Found</h5>
                                            <p className="text-muted mb-0">We've searched
                                                more
                                                than 150+
                                                Orders We did not find any orders for you
                                                search.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        {/*.card*/}
                    </div>
                    {/*end col */}
                </div>
                {/*end row */}
                <div
                    className="row align-items-center justify-content-between text-center text-sm-start">
                    <div className="col-sm">
                        <div className="text-dark fw-medium fs-16" id="itemsShown">
                            Showing 1-10
                        </div>
                    </div>
                    {/*end col */}
                    <div className="col-sm-auto mt-3 mt-sm-0">
                        <div
                            className="pagination-wrap hstack gap-2 justify-content-center">
                            <a className="page-item pagination-prev disabled" id="prevBtn"
                               href="javascript:void(0);">
                                <i className=" ri-arrow-left-line"></i>
                            </a>
                            <ul className="pagination listjs-pagination mb-0"
                                id="pagination">
                                <li className="active">
                                    <a className="page" href="#" data-i="1"
                                       data-page="8">1</a>
                                </li>
                            </ul>
                            <a className="page-item pagination-next" id="nextBtn"
                               href="javascript:void(0);">
                                <i className=" ri-arrow-right-line"></i>
                            </a>
                        </div>
                        {/*.pagination-wrap*/}
                    </div>
                    {/*end col */}
                </div>
                {/*end row*/}
            </div>
        </div>
    );
};

export default TransactionHistory;