import React, {useState, useEffect} from 'react';

const SubmitTicket = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [filters, setFilters] = useState({
        requestId: '',
        transactionId: '',
        date: '',
        status: ''
    });

    const handleSearchChange = (e) => setSearchTerm(e.target.value);
    const handleFilterChange = (e) => {
        const {name, value} = e.target;
        setFilters((prev) => ({...prev, [name]: value}));
    };

    // Example for handling ticket data fetching
    useEffect(() => {
        // fetch data based on filters or searchTerm
    }, [filters, searchTerm]);

    // Sample ticket data, could be fetched from an API
    const tickets = [
        {
            id: 1,
            date: '09 Sep 2024',
            type: 'Payment Issue',
            subject: 'Payment Issue',
            description: 'A brief description......',
            priority: 'High',
            status: 'Pending'
        },
        {
            id: 2,
            date: '09 Sep 2024',
            type: 'Payment Issue',
            subject: 'Payment Issue',
            description: 'A brief description......',
            priority: 'High',
            status: 'Pending'
        },
        {
            id: 3,
            date: '09 Sep 2024',
            type: 'Payment Issue',
            subject: 'Payment Issue',
            description: 'A brief description......',
            priority: 'High',
            status: 'Pending'
        }
    ];

    const renderTicketRows = () => {
        return tickets.map((ticket, index) => (
            <tr key={ticket.id}>
                <td className="id">{ticket.id}</td>
                <td className="date">{ticket.date}</td>
                <td className="type">{ticket.type}</td>
                <td className="subject">{ticket.subject}</td>
                <td className="description">{ticket.description}</td>
                <td className="priority">{ticket.priority}</td>
                <td className="status">
                    <span className="badge bg-secondary-subtle text-secondary fs-14">{ticket.status}</span>
                </td>
            </tr>
        ));
    };

    return (
        <div className="main-content">
            <div className="page-content bg-light min-vh-100">
                <div className="container-fluid">
                    <div className="row">
                        <div className="col">
                            <div className="h-100">
                                <div className="row mb-3 pb-1">
                                    <div className="col-12">
                                        <div className="d-flex align-items-lg-center flex-lg-row flex-column">
                                            <div className="flex-grow-1">
                                                <h4 className="fs-24 fw-bold mb-3">Submit your Tickets</h4>
                                                <p className="fs-16 text-dark">A brief Description.....</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="row">
                                    <div className="col-xl-12">
                                        <div className="table-wrapper">
                                            <div className="row mb-4 align-items-center">
                                                <div className="col-sm-5">
                                                    <h4 className="fs-24 fw-bold mb-3 mb-sm-0">Tickets Overview</h4>
                                                </div>
                                                <div className="col-sm-7">
                                                    <div className="d-flex flex-wrap justify-content-sm-end gap-md-2">
                                                        <div className="col-md-auto col-12 pe-2 pe-sm-0">
                                                            <button
                                                                className="btn btn-primary btn-animation waves-effect waves-light w-100"
                                                                data-bs-toggle="modal"
                                                                data-bs-target="#submitTicketModal">
                                                                Submit Ticket
                                                            </button>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="row mb-4 align-items-center">
                                                <div className="col-lg-6 ms-auto">
                                                    <div className="d-flex flex-wrap justify-content-sm-end">
                                                        <div
                                                            className="col-lg-6 col-md-8 col-12 search-box mb-3 mb-sm-0 pe-sm-2">
                                                            <input
                                                                type="text"
                                                                className="form-control search"
                                                                id="searchInput"
                                                                placeholder="Search anything here...."
                                                                value={searchTerm}
                                                                onChange={handleSearchChange}
                                                            />
                                                            <i className="ri-search-line search-icon"></i>
                                                        </div>
                                                        <div className="col-lg-auto col-md-2 col-6 ps-2">
                                                            <button
                                                                className="btn btn-outline-secondary waves-effect waves-light w-100">
                                                                <i className="ri-filter-3-fill align-middle"></i> Filter
                                                            </button>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="row mb-4">
                                                <div className="col-sm-8">
                                                    <div className="d-md-flex align-items-center gap-3 gap-md-2">
                                                        <div className="col-lg-3 mb-3 mb-sm-0">
                                                            <select className="js-example-basic-single"
                                                                    name="request-id" onChange={handleFilterChange}>
                                                                <option value="">Request ID</option>
                                                                <option value="REQ-1001">REQ-1001</option>
                                                                <option value="REQ-1002">REQ-1002</option>
                                                            </select>
                                                        </div>
                                                        <div className="col-lg-3 mb-3 mb-sm-0">
                                                            <select className="js-example-basic-single"
                                                                    name="transaction-id" onChange={handleFilterChange}>
                                                                <option value="">Transaction ID</option>
                                                                <option value="TX12345">TX12345</option>
                                                            </select>
                                                        </div>
                                                        <div className="col-lg-3 mb-3 mb-sm-0">
                                                            <select className="js-example-basic-single"
                                                                    name="select-date" onChange={handleFilterChange}>
                                                                <option value="">Select Date</option>
                                                                <option value="2024-12-01">Dec 1, 2024</option>
                                                            </select>
                                                        </div>
                                                        <div className="col-lg-3 mb-3 mb-sm-0">
                                                            <select className="js-example-basic-single"
                                                                    name="select-status" onChange={handleFilterChange}>
                                                                <option value="">Select Status</option>
                                                                <option value="completed">Completed</option>
                                                                <option value="failed">Failed</option>
                                                            </select>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="col-sm-4">
                                                    <div className="d-flex justify-content-sm-end gap-md-2">
                                                        <button
                                                            className="btn btn-primary waves-effect waves-light px-lg-5 px-md-3 w-100">Apply
                                                        </button>
                                                        <button
                                                            className="btn btn-outline-secondary waves-effect waves-light px-lg-5 px-md-3 w-100">Clear
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>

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
                                                                        <th scope="col">Sr.</th>
                                                                        <th scope="col">Submitted Date</th>
                                                                        <th scope="col">Type</th>
                                                                        <th scope="col">Subject</th>
                                                                        <th scope="col">Description</th>
                                                                        <th scope="col">Priority</th>
                                                                        <th scope="col">Status</th>
                                                                    </tr>
                                                                    </thead>
                                                                    <tbody className="list">
                                                                    {renderTicketRows()}
                                                                    </tbody>
                                                                </table>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>

                                            <div
                                                className="row align-items-center justify-content-between text-center text-sm-start">
                                                <div className="col-sm">
                                                    <div className="text-dark fw-medium fs-16" id="itemsShown">Showing
                                                        1-10
                                                    </div>
                                                </div>
                                                <div className="col-sm-auto mt-3 mt-sm-0">
                                                    <div
                                                        className="pagination-wrap hstack gap-2 justify-content-center">
                                                        <a className="page-item pagination-prev disabled" id="prevBtn"
                                                           href="javascript:void(0);">
                                                            <i className="ri-arrow-left-line"></i>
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
                                                            <i className="ri-arrow-right-line"></i>
                                                        </a>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SubmitTicket;