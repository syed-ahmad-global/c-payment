import React from "react";
import "./serverStatus.css"

const ServerStatus = () => {
    // Sample data for the server status table
    const tableData = [
        {
            coin: "Bitcoin",
            symbol: "fab fa-bitcoin",
            name: "BTC",
            status: "online",
            connectivity: "Stable",
            volume: "23,6784 USD",
            minPayment: "23,6784 USD",
        }, {
            coin: "Bitcoin",
            symbol: "fab fa-bitcoin",
            name: "BTC",
            status: "online",
            connectivity: "Stable",
            volume: "23,6784 USD",
            minPayment: "23,6784 USD",
        }, {
            coin: "Bitcoin",
            symbol: "fab fa-bitcoin",
            name: "BTC",
            status: "offline",
            connectivity: "Unstable",
            volume: "23,6784 USD",
            minPayment: "23,6784 USD",
        }, {
            coin: "Bitcoin",
            symbol: "fab fa-bitcoin",
            name: "BTC",
            status: "online",
            connectivity: "Stable",
            volume: "23,6784 USD",
            minPayment: "23,6784 USD",
        }, {
            coin: "Bitcoin",
            symbol: "fab fa-bitcoin",
            name: "BTC",
            status: "online",
            connectivity: "Stable",
            volume: "23,6784 USD",
            minPayment: "23,6784 USD",
        }, {
            coin: "Bitcoin",
            symbol: "fab fa-bitcoin",
            name: "BTC",
            status: "online",
            connectivity: "Stable",
            volume: "23,6784 USD",
            minPayment: "23,6784 USD",
        }, {
            coin: "Bitcoin",
            symbol: "fab fa-bitcoin",
            name: "BTC",
            status: "online",
            connectivity: "Stable",
            volume: "23,6784 USD",
            minPayment: "23,6784 USD",
        }, {
            coin: "Bitcoin",
            symbol: "fab fa-bitcoin",
            name: "BTC",
            status: "online",
            connectivity: "Stable",
            volume: "23,6784 USD",
            minPayment: "23,6784 USD",
        }, {
            coin: "Bitcoin",
            symbol: "fab fa-bitcoin",
            name: "BTC",
            status: "online",
            connectivity: "Stable",
            volume: "23,6784 USD",
            minPayment: "23,6784 USD",
        }, {
            coin: "Bitcoin",
            symbol: "fab fa-bitcoin",
            name: "BTC",
            status: "online",
            connectivity: "Stable",
            volume: "23,6784 USD",
            minPayment: "23,6784 USD",
        },

    ];

    // Sample pagination data
    const totalPages = 13;
    const currentPage = 1;

    return (
        <div className="server-status-area pt--100 pb--100 pt_sm--50 pb_sm--50">
            <div className="container">
                <div className="row">
                    <div className="table-responsive">
                        <table className="table table-borderless server-status-table">
                            <thead>
                            <tr>
                                <th>Coins</th>
                                <th>Status</th>
                                <th>Network Connectivity</th>
                                <th>Transaction Volume</th>
                                <th>Minimum Payment</th>
                            </tr>
                            </thead>
                            <tbody>
                            {tableData.map((row, index) => (
                                <tr key={index}>
                                    <td>
                                        <a href="#" className="coin-info">
                                            <i className={`fab fa-${row.symbol.toLowerCase()} coin-icon`}></i>
                                            <div className="coin-details">
                                                <p>{row.coin}</p>
                                                <span>{row.name}</span>
                                            </div>
                                        </a>
                                    </td>
                                    <td>
                                        <div
                                            className={`status-indicator ${
                                                row.status === "online" ? "online" : "offline"
                                            }`}
                                        ></div>
                                    </td>
                                    <td>
                                            <span
                                                className={`badge connectivity-${
                                                    row.connectivity.toLowerCase() === "stable"
                                                        ? "stable"
                                                        : "unstable"
                                                }`}
                                            >
                                                {row.connectivity}
                                            </span>
                                    </td>
                                    <td>{row.volume}</td>
                                    <td>{row.minPayment}</td>
                                </tr>
                            ))}
                            </tbody>
                        </table>
                    </div>
                </div>
                {/* Pagination */}
                <div className="row">
                    <div className="col-12">
                        <nav className="pagination-container">
                            <ul className="pagination">
                                <li className={`page-item ${currentPage === 1 ? "disabled" : ""}`}>
                                    <a href="#" className="page-link" tabIndex="-1">
                                        <i className="far fa-arrow-left"></i>
                                    </a>
                                </li>
                                {[...Array(totalPages)].map((_, index) => (
                                    <li
                                        key={index}
                                        className={`page-item ${
                                            currentPage === index + 1 ? "active" : ""
                                        }`}
                                    >
                                        <a href="#" className="page-link">
                                            {index + 1}
                                        </a>
                                    </li>
                                ))}
                                <li className="page-item disabled dots">
                                    <a href="#" className="page-link">
                                        <i className="fal fa-ellipsis-h"></i>
                                    </a>
                                </li>
                                <li className={`page-item ${currentPage === totalPages ? "disabled" : ""}`}>
                                    <a href="#" className="page-link">
                                        <i className="far fa-arrow-right"></i>
                                    </a>
                                </li>
                            </ul>
                        </nav>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ServerStatus;
