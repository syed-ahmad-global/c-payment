import React from 'react';
import "./transactionHistory.css"

const TransactionHistory = () => {
    return (
        <>
            <div className="col-xl-12">
                <div className="table-wrapper">
                    <div className="row mb-4 align-items-center">
                        <div className="col-sm-5">
                            <div>
                                <h4 className="fs-24 fw-bold mb-3 mb-sm-0">
                                    Transactions History
                                </h4>
                            </div>
                        </div>
                        {/*.col-->*/}
                        <div className="col-sm-7">
                            <div className="d-flex flex-wrap justify-content-sm-end gap-md-2">
                                <div
                                    className="col-lg-5 col-md-5 col-12 search-box mb-3 mb-sm-0">
                                    <input type="text" className="form-control search"
                                           id="searchInput"
                                           placeholder="Search anything here...."/>
                                    <i className="ri-search-line search-icon"></i>
                                </div>
                                <div className="col-md-auto col-6 pe-2 pe-sm-0">
                                    <button
                                        className="btn btn-primary waves-effect waves-light px_md-2 w-100">
                                        <i className="las la-download align-middle"></i>
                                        Download
                                    </button>
                                </div>
                                <div className="col-md-auto col-6 ps-2 ps-sm-0">
                                    <button
                                        className="btn btn-outline-secondary waves-effect waves-light px_md-2 w-100">
                                        View All
                                        <i className="ri-arrow-right-up-line align-middle"></i>
                                    </button>
                                </div>
                            </div>
                        </div>
                        {/*.col-->*/}
                    </div>
                    {/*end row-->*/}
                    <div className="row">
                        <div className="col-xl-12">
                            {/*card -->*/}
                            <div className="card">
                                <div className="card-body">
                                    <div className="table-responsive table-card mb-1">
                                        <table
                                            className="table table-borderless table-centered align-middle table-nowrap mb-1"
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
                                            {/*end tr -->*/}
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
                                            {/*end tr -->*/}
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
                                            {/*end tr -->*/}
                                            </tbody>
                                        </table>
                                        <div className="noresult mb-4" style={{display: 'none'}}>
                                            <div className="text-center">
                                                <lord-icon
                                                    src="https://cdn.lordicon.com/msoeawqm.json"
                                                    trigger="loop"
                                                    colors="primary:#121331,secondary:#08a88a"
                                                    style={{width: "75px", height: "75px"}}>
                                                </lord-icon>
                                                <h5 className="mt-2">Sorry! No Result Found</h5>
                                                <p className="text-muted mb-0">
                                                    We've searched
                                                    more
                                                    than 150+
                                                    Orders We did not find any orders for you
                                                    search.
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                {/*.card-body-->*/}
                            </div>
                            {/*.card-->*/}
                        </div>
                        {/*.col-->*/}
                    </div>
                    {/*end row-->*/}
                    <div
                        className="row align-items-center justify-content-between text-center text-sm-start">
                        <div className="col-sm">
                            <div className="text-dark fw-medium fs-16" id="itemsShown">
                                Showing 1-10
                            </div>
                        </div>
                        {/*end col -->*/}
                        <div className="col-sm-auto mt-3 mt-sm-0">
                            <div
                                className="pagination-wrap hstack gap-2 justify-content-center">
                                <a className="page-item pagination-prev disabled" id="prevBtn"
                                   href="#">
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
                                   href="#">
                                    <i className=" ri-arrow-right-line"></i>
                                </a>
                            </div>
                            {/*.pagination-wrap-->*/}
                        </div>
                        {/*end col -->*/}
                    </div>
                    {/*end row-->*/}
                </div>
            </div>
            {/*.col-->*/}
        </>

    );
};

export default TransactionHistory;