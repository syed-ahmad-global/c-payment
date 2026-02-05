import React from 'react';
import Summary from "../components/summaryRefund/Summary.jsx";
import PieChart from "../components/apexChart/PieChart.jsx";


const RefundDetailsPage = () => {
    return (
        <div className="main-content">
            <div className="page-content  bg-light">
                <div className="container-fluid">
                    <div className="row">
                        <div className="col">
                            <div className="h-100">
                                {/* Row 1*/}
                                <div className="row">
                                    <Summary/>
                                    <div className="col-xl-4 col-statistics">
                                        <div className="card card-height-100 bg-transparent shadow-none">
                                            <div>
                                                <h4 className="fs-24 fw-bold mb-4">Statistics</h4>
                                            </div>
                                            {/*card */}
                                            <div className="card card-height-100">
                                                <div
                                                    className="card-body d-flex align-items-center justify-content-center">
                                                    <div className="row">
                                                        {/*Statistics Section */}
                                                        <div className="col-7 me-0 d-flex flex-column gap-3">
                                                            <div className="statistics-wrapper">
                                                                <p className="fs-14 fs_md-11 fw-medium text-secondary mb-0">
                                                                    Product/Service Issues
                                                                </p>
                                                                <h4
                                                                    className="fs-22 fs_md-18 fw-semibold ff-secondary mb-0">
                                                                    No. of requests
                                                                </h4>
                                                            </div>
                                                            <div className="statistics-wrapper">
                                                                <p className="fs-14 fs_md-11 fw-medium text-secondary mb-0">
                                                                    Payment
                                                                    Errors
                                                                </p>
                                                                <h4
                                                                    className="fs-22 fs_md-18 fw-semibold ff-secondary mb-0">
                                                                    No. of requests
                                                                </h4>
                                                            </div>
                                                            <div className="statistics-wrapper">
                                                                <p className="fs-14 fs_md-11 fw-medium text-secondary mb-0">
                                                                    Customer Dissatisfaction
                                                                </p>
                                                                <h4
                                                                    className="fs-22 fs_md-18 fw-semibold ff-secondary mb-0">
                                                                    No. of requests
                                                                </h4>
                                                            </div>
                                                        </div>
                                                        {/*end col */}
                                                        {/*Pie Chart Section */}
                                                        <div className="col-5 ps-0">
                                                            <PieChart
                                                                className="position-relative"
                                                                seriesData={[60, 30, 17, 17]}
                                                                labels={['Confirmed', 'Cancelled', 'Failed', 'Pending']}
                                                                colors={['#1CB066', '#EB1D40', '#F5D849', '#A1A1A1']}
                                                            />
                                                        </div>
                                                    </div>
                                                    {/*end row */}
                                                </div>
                                                {/*end card body */}
                                            </div>
                                            {/*end card */}
                                        </div>
                                    </div>
                                </div>
                                {/*end row */}
                                <div className="row">
                                    <div className="col-xl-12">
                                        <div className="table-wrapper">
                                            <div className="row mb-4 align-items-center">
                                                <div className="col-sm-5">
                                                    <div>
                                                        <h4 className="fs-24 fw-bold mb-3 mb-sm-0">Refunds Details</h4>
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
                                                {/*end col */}
                                            </div>
                                            {/*end row */}
                                            <div className="row">
                                                <div className="col-xl-12">
                                                    {/*card */}
                                                    <div className="card">
                                                        <div className="card-body">
                                                            <div className="table-responsive table-card mb-1"
                                                                 style={{textAlign: "center"}}>
                                                                <table
                                                                    className="table table-borderless table-centered align-middle table-nowrap mb-0"
                                                                    id="dataTable">
                                                                    <thead className="table-light">
                                                                    <tr>
                                                                        <th scope="col">Request ID</th>
                                                                        <th scope="col">Transaction ID</th>
                                                                        <th scope="col">Amount</th>
                                                                        <th scope="col">Reason</th>
                                                                        <th scope="col">Date Submitted</th>
                                                                        <th scope="col">Last Update</th>
                                                                        <th scope="col">Status</th>
                                                                    </tr>
                                                                    </thead>
                                                                    <tbody className="list">
                                                                    <tr>
                                                                        <td className="id">#4567987576</td>
                                                                        <td className="id">#4567987576</td>
                                                                        <td className="amount">2,3467$</td>
                                                                        <td className="reason">Payment Errors</td>
                                                                        <td className="date-submitted">09 Sep 16:56</td>
                                                                        <td className="last-update">09 Sep 16:56</td>
                                                                        <td className="status">
                                                                                <span
                                                                                    className="badge bg-success-subtle text-success fs-14">Completed</span>
                                                                        </td>
                                                                    </tr>
                                                                    {/*end tr */}
                                                                    <tr>
                                                                        <td className="id">#4567987576</td>
                                                                        <td className="id">#4567987576</td>
                                                                        <td className="amount">2,3467$</td>
                                                                        <td className="reason">Payment Errors</td>
                                                                        <td className="date-submitted">09 Sep 16:56</td>
                                                                        <td className="last-update">09 Sep 16:56</td>
                                                                        <td className="status">
                                                                                <span
                                                                                    className="badge bg-danger-subtle text-danger fs-14">Failed</span>
                                                                        </td>
                                                                    </tr>
                                                                    {/*end tr */}
                                                                    <tr>
                                                                        <td className="id">#4567987576</td>
                                                                        <td className="id">#4567987576</td>
                                                                        <td className="amount">2,3467$</td>
                                                                        <td className="reason">Payment Errors</td>
                                                                        <td className="date-submitted">09 Sep 16:56</td>
                                                                        <td className="last-update">09 Sep 16:56</td>
                                                                        <td className="status">
                                                                                <span
                                                                                    className="badge bg-secondary-subtle text-secondary fs-14">Pending</span>
                                                                        </td>
                                                                    </tr>
                                                                    {/*end tr */}
                                                                    <tr>
                                                                        <td className="id">#4567987576</td>
                                                                        <td className="id">#4567987576</td>
                                                                        <td className="amount">2,3467$</td>
                                                                        <td className="reason">Payment Errors</td>
                                                                        <td className="date-submitted">09 Sep 16:56</td>
                                                                        <td className="last-update">09 Sep 16:56</td>
                                                                        <td className="status">
                                                                                <span
                                                                                    className="badge bg-danger-subtle text-danger fs-14">Cancelled</span>
                                                                        </td>
                                                                    </tr>
                                                                    {/*end tr */}
                                                                    <tr>
                                                                        <td className="id">#4567987576</td>
                                                                        <td className="id">#4567987576</td>
                                                                        <td className="amount">2,3467$</td>
                                                                        <td className="reason">Payment Errors</td>
                                                                        <td className="date-submitted">09 Sep 16:56</td>
                                                                        <td className="last-update">09 Sep 16:56</td>
                                                                        <td className="status">
                                                                                <span
                                                                                    className="badge bg-success-subtle text-success fs-14">Completed</span>
                                                                        </td>
                                                                    </tr>
                                                                    {/*end tr */}
                                                                    <tr>
                                                                        <td className="id">#4567987576</td>
                                                                        <td className="id">#4567987576</td>
                                                                        <td className="amount">2,3467$</td>
                                                                        <td className="reason">Payment Errors</td>
                                                                        <td className="date-submitted">09 Sep 16:56</td>
                                                                        <td className="last-update">09 Sep 16:56</td>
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
                                                        {/*.card-body*/}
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
                                    {/*.col*/}
                                </div>
                                {/*end row */}
                            </div>
                            {/*end .h-100*/}
                        </div>
                        {/*end col */}
                    </div>
                </div>
                {/*container-fluid */}
            </div>
            {/*End Page-content */}
        </div>
    );
};

export default RefundDetailsPage;