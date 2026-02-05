import React from 'react';

// Reusable TableRow Component
const TableRow = ({name, keyUrl, permission, createdAt, lastUsed, status}) => (
    <tr>
        <td className="name">{name}</td>
        <td className="key">{keyUrl}</td>
        <td className="permission">{permission}</td>
        <td className="created-at">{createdAt}</td>
        <td className="last-update">{lastUsed}</td>
        <td className="status">
            <span
                className={`badge ${status === 'Active' ? 'bg-success-subtle text-success' : ''} fs-14`}>{status}</span>
        </td>
        <td className="action">
            <div className="d-flex align-items-center gap-3">
                <div className="form-check form-switch toggle">
                    <input className="form-check-input code-switcher" type="checkbox" id="base-class" checked/>
                </div>
                <ActionIcon icon="bx-edit" color="primary"/>
                <ActionIcon icon="bx-trash" color="danger"/>
            </div>
        </td>
    </tr>
);

// Action Icon Component
const ActionIcon = ({icon, color}) => (
    <div className="avatar-xxs flex-shrink-0 mb-1">
        <span className={`avatar-title bg-${color}-subtle rounded fs-18 cursor-pointer`}>
            <i className={`bx ${icon} text-${color}`}></i>
        </span>
    </div>
);

const ApiPluginSettingPage = () => {
    // Sample data for table rows
    const apiKeys = [
        {
            name: 'A short title',
            keyUrl: '#4567987576',
            permission: '#4567987576',
            createdAt: '09 Sep 13:56',
            lastUsed: '09 Sep 13:56',
            status: 'Active'
        },
        {
            name: 'A short title',
            keyUrl: '#789456123',
            permission: '#789456123',
            createdAt: '10 Oct 14:00',
            lastUsed: '10 Oct 14:00',
            status: 'Active'
        },
        // Add more rows as needed
    ];

    return (
        <div className="main-content">
            <div className="page-content bg-light min-vh-100">
                <div className="container-fluid">
                    <div className="row">
                        <div className="col">
                            <div className="h-100">
                                <div className="row mb-4 align-items-center">
                                    <div className="col-sm-5">
                                        <h4 className="fs-24 fw-bold mb-3 mb-sm-0">API Keys</h4>
                                    </div>
                                    <div className="col-sm-7">
                                        <div className="d-flex flex-wrap justify-content-sm-end gap-md-2">
                                            <div className="col-md-auto col-12 pe-2 pe-sm-0">
                                                <button
                                                    className="btn btn-primary btn-animation waves-effect waves-light w-100"
                                                    data-bs-toggle="modal"
                                                    data-bs-target="#createApiModal"
                                                >
                                                    <i className="ri-add-line align-middle"></i>
                                                    Create API Key
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="row">
                                    <div className="col-xl-12">
                                        <div className="card">
                                            <div className="card-body">
                                                <div className="table-responsive table-card mb-1"
                                                     style={{textAlign: "center"}}>
                                                    <table
                                                        className="table table-borderless table-centered align-middle table-nowrap mb-0"
                                                        id="customerTable"
                                                        style={{margin: "0 auto", textAlign: "left"}}>
                                                        <thead className="table-light">
                                                        <tr>
                                                            <th scope="col">Name</th>
                                                            <th scope="col">Key URL</th>
                                                            <th scope="col">Permission</th>
                                                            <th scope="col">Created at</th>
                                                            <th scope="col">Last used</th>
                                                            <th scope="col">Status</th>
                                                            <th scope="col">Action</th>
                                                        </tr>
                                                        </thead>
                                                        <tbody className="list">
                                                        {apiKeys.map((key, index) => (
                                                            <TableRow key={index} {...key} />
                                                        ))}
                                                        </tbody>
                                                    </table>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="row mt-3">
                                    <div className="col-12">
                                        <div className="d-flex align-items-lg-center flex-lg-row flex-column">
                                            <div className="flex-grow-1">
                                                <h4 className="fs-24 fw-bold mb-2">Plugin Management</h4>
                                                <p className="fs-16 text-muted">Integrate plugins for popular e-commerce
                                                    platforms (WooCommerce, Shopify, Magento).</p>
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

export default ApiPluginSettingPage;
