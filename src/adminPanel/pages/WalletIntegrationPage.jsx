import React from 'react';

const WalletIntegrationPage = () => {
    return (
        <div className="main-content">
            <div className="page-content bg-light">
                <div className="container-fluid">
                    <div className="row">
                        <div className="col">
                            <div className="h-100">
                                <div className="row mb-3 pb-1">
                                    <div className="col-12">
                                        <div className="d-flex align-items-lg-center flex-lg-row flex-column">
                                            <div className="flex-grow-1">
                                                <h4 className="fs-24 fw-bold mb-3">Instructions and guidance on how to
                                                    link
                                                    different wallet types:</h4>
                                                <p className="fs-16 text-dark">A brief description.....</p>
                                            </div>
                                        </div>
                                        {/* end card header */}
                                    </div>
                                    {/*end col*/}
                                </div>
                                {/* end row */}
                                <div className="row">
                                    <div className="col-xl-12 mb-5">
                                        <div className="d-flex align-items-lg-center flex-lg-row flex-column">
                                            <div className="flex-grow-1">
                                                <h4 className="fs-24 fw-bold mb-3 mb-sm-0">Wallet List</h4>
                                            </div>
                                            <div className="col-auto">
                                                <button type="button"
                                                        className="btn btn-primary btn-animation waves-effect waves-light"
                                                        data-bs-toggle="modal" data-bs-target="#walletModal">
                                                    <i className="ri-add-line align-middle"></i>Add New Wallet
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                    {/* end col */}
                                </div>
                                {/* end row */}
                                <div className="row">
                                    <div className="col-xl-3 col-md-6 wallet-card">
                                        {/* card */}
                                        <div className="card card-animate card-height-100">
                                            <div className="card-body d-flex flex-column">
                                                <div className="d-flex align-items-center gap-3 mb-3">
                                                    <p className="fs-16 fw-medium text-light mb-0">Wallet Address</p>
                                                    <i className="ri-eye-off-line fs-16 text-light align-middle cursor-pointer"
                                                       id="toggleBalance">
                                                    </i>
                                                </div>
                                                <div>
                                                    <p id="balance-show" className="fs-16 fw-medium text-light mb-2">
                                                        ************6789
                                                    </p>
                                                    <p id="balance-hide"
                                                       className="fs-16 fw-medium text-light mb-2 d-none">
                                                        SD657HJ123456789
                                                    </p>
                                                    <p className="fs-16 fw-medium text-light mb-2">Total Balance</p>
                                                    <h4 className="fs-24 fw-bold ff-secondary text-light mb-0">
                                                        2567.98 BTC
                                                    </h4>
                                                </div>
                                            </div>
                                            {/* end card body */}
                                        </div>
                                        {/* end card */}
                                    </div>
                                    {/* end col */}
                                    <div className="col-xl-3 col-md-6 wallet-card">
                                        {/* card */}
                                        <div className="card card-animate card-height-100">
                                            <div className="card-body d-flex flex-column">
                                                <div className="d-flex align-items-center gap-2 mb-5">
                                                    <div className="avatar-xs flex-shrink-0 mb-1">
                                                        <span className="avatar-title bg-primary-subtle rounded fs-3">
                                                            <i className="bx bx-dollar-circle text-primary"></i>
                                                        </span>
                                                    </div>
                                                    <p className="fs-16 fw-medium mb-0">
                                                        USD
                                                    </p>
                                                </div>
                                                <div className="d-flex align-items-end justify-content-between mt-auto">
                                                    <div>
                                                        <h4 className="fs-24 fw-bold ff-secondary mb-0">
                                                            <span className="counter-value"
                                                                  data-target="2567.98">0</span>
                                                            USD
                                                        </h4>
                                                    </div>
                                                </div>
                                            </div>
                                            {/* end card body */}
                                        </div>
                                        {/* end card */}
                                    </div>
                                    {/* end col */}
                                    <div className="col-xl-3 col-md-6 wallet-card">
                                        {/* card */}
                                        <div className="card card-animate card-height-100">
                                            <div className="card-body d-flex flex-column">
                                                <div className="d-flex align-items-center gap-2 mb-5">
                                                    <div className="avatar-xs flex-shrink-0 mb-1">
                                                        <span className="avatar-title bg-primary-subtle rounded fs-3">
                                                            <i
                                                                className="bx bx-euro text-primary fs-20 border border-2 border-primary rounded-circle"></i>
                                                        </span>
                                                    </div>
                                                    <p className="fs-16 fw-medium mb-0">
                                                        EUR
                                                    </p>
                                                </div>
                                                <div className="d-flex align-items-end justify-content-between mt-auto">
                                                    <div>
                                                        <h4 className="fs-24 fw-bold ff-secondary mb-0">
                                                            <span className="counter-value"
                                                                  data-target="2567.98">0</span>
                                                            EUR
                                                        </h4>
                                                    </div>
                                                </div>
                                            </div>
                                            {/* end card body */}
                                        </div>
                                        {/* end card */}
                                    </div>
                                    {/* end col */}
                                    <div className="col-xl-3 col-md-6 wallet-card">
                                        {/* card */}
                                        <div className="card card-animate card-height-100">
                                            <div className="card-body d-flex flex-column">
                                                <div className="d-flex align-items-center gap-2 mb-5">
                                                    <div className="avatar-xs flex-shrink-0 mb-1">
                                                        <span className="avatar-title bg-primary-subtle rounded fs-3">
                                                            <i
                                                                className="bx bx-euro text-primary fs-20 border border-2 border-primary rounded-circle"></i>
                                                        </span>
                                                    </div>
                                                    <p className="fs-16 fw-medium mb-0">
                                                        EUR
                                                    </p>
                                                </div>
                                                <div className="d-flex align-items-end justify-content-between mt-auto">
                                                    <div>
                                                        <h4 className="fs-24 fw-bold ff-secondary mb-0">
                                                            <span className="counter-value"
                                                                  data-target="2567.98">0</span>
                                                            EUR
                                                        </h4>
                                                    </div>
                                                </div>
                                            </div>
                                            {/* end card body */}
                                        </div>
                                        {/* end card */}
                                    </div>
                                    {/* end col */}
                                </div>
                                {/* end row */}
                                <div className="row">
                                    <div className="col-xl-3 col-md-6 wallet-card">
                                        {/* card */}
                                        <div className="card card-animate card-height-100">
                                            <div className="card-body d-flex flex-column">
                                                <div className="d-flex align-items-center gap-3 mb-3">
                                                    <p className="fs-16 fw-medium text-light mb-0">Wallet Address</p>
                                                    <i className="ri-eye-off-line fs-16 text-light align-middle cursor-pointer"
                                                       id="toggleBalance">
                                                    </i>
                                                </div>
                                                <div>
                                                    <p id="balance-show" className="fs-16 fw-medium text-light mb-2">
                                                        ************6789
                                                    </p>
                                                    <p id="balance-hide"
                                                       className="fs-16 fw-medium text-light mb-2 d-none">
                                                        SD657HJ123456789
                                                    </p>
                                                    <p className="fs-16 fw-medium text-light mb-2">Total Balance</p>
                                                    <h4 className="fs-24 fw-bold ff-secondary text-light mb-0">
                                                        2567.98 BTC
                                                    </h4>
                                                </div>
                                            </div>
                                            {/* end card body */}
                                        </div>
                                        {/* end card */}
                                    </div>
                                    {/* end col */}
                                    <div className="col-xl-3 col-md-6 wallet-card">
                                        {/* card */}
                                        <div className="card card-animate card-height-100">
                                            <div className="card-body d-flex flex-column">
                                                <div className="d-flex align-items-center gap-2 mb-5">
                                                    <div className="avatar-xs flex-shrink-0 mb-1">
                                                        <span className="avatar-title bg-primary-subtle rounded fs-3">
                                                            <i className="bx bx-dollar-circle text-primary"></i>
                                                        </span>
                                                    </div>
                                                    <p className="fs-16 fw-medium mb-0">
                                                        USD
                                                    </p>
                                                </div>
                                                <div className="d-flex align-items-end justify-content-between mt-auto">
                                                    <div>
                                                        <h4 className="fs-24 fw-bold ff-secondary mb-0">
                                                            <span className="counter-value"
                                                                  data-target="2567.98">0</span>
                                                            USD
                                                        </h4>
                                                    </div>
                                                </div>
                                            </div>
                                            {/* end card body */}
                                        </div>
                                        {/* end card */}
                                    </div>
                                    {/* end col */}
                                    <div className="col-xl-3 col-md-6 wallet-card">
                                        {/* card */}
                                        <div className="card card-animate card-height-100">
                                            <div className="card-body d-flex flex-column">
                                                <div className="d-flex align-items-center gap-2 mb-5">
                                                    <div className="avatar-xs flex-shrink-0 mb-1">
                                                        <span className="avatar-title bg-primary-subtle rounded fs-3">
                                                            <i
                                                                className="bx bx-euro text-primary fs-20 border border-2 border-primary rounded-circle"></i>
                                                        </span>
                                                    </div>
                                                    <p className="fs-16 fw-medium mb-0">
                                                        EUR
                                                    </p>
                                                </div>
                                                <div className="d-flex align-items-end justify-content-between mt-auto">
                                                    <div>
                                                        <h4 className="fs-24 fw-bold ff-secondary mb-0">
                                                            <span className="counter-value"
                                                                  data-target="2567.98">0</span>
                                                            EUR
                                                        </h4>
                                                    </div>
                                                </div>
                                            </div>
                                            {/* end card body */}
                                        </div>
                                        {/* end card */}
                                    </div>
                                    {/* end col */}
                                    <div className="col-xl-3 col-md-6 wallet-card">
                                        {/* card */}
                                        <div className="card card-animate card-height-100">
                                            <div className="card-body d-flex flex-column">
                                                <div className="d-flex align-items-center gap-2 mb-5">
                                                    <div className="avatar-xs flex-shrink-0 mb-1">
                                                        <span className="avatar-title bg-primary-subtle rounded fs-3">
                                                            <i
                                                                className="bx bx-euro text-primary fs-20 border border-2 border-primary rounded-circle"></i>
                                                        </span>
                                                    </div>
                                                    <p className="fs-16 fw-medium mb-0">
                                                        EUR
                                                    </p>
                                                </div>
                                                <div className="d-flex align-items-end justify-content-between mt-auto">
                                                    <div>
                                                        <h4 className="fs-24 fw-bold ff-secondary mb-0">
                                                            <span className="counter-value"
                                                                  data-target="2567.98">0</span>
                                                            EUR
                                                        </h4>
                                                    </div>
                                                </div>
                                            </div>
                                            {/* end card body */}
                                        </div>
                                        {/* end card */}
                                    </div>
                                    {/* end col */}
                                </div>
                                {/* end row */}
                                <div className="row">
                                    <div className="col-xl-3 col-md-6 wallet-card">
                                        {/* card */}
                                        <div className="card card-animate card-height-100">
                                            <div className="card-body d-flex flex-column">
                                                <div className="d-flex align-items-center gap-3 mb-3">
                                                    <p className="fs-16 fw-medium text-light mb-0">Wallet Address</p>
                                                    <i className="ri-eye-off-line fs-16 text-light align-middle cursor-pointer"
                                                       id="toggleBalance">
                                                    </i>
                                                </div>
                                                <div>
                                                    <p id="balance-show" className="fs-16 fw-medium text-light mb-2">
                                                        ************6789
                                                    </p>
                                                    <p id="balance-hide"
                                                       className="fs-16 fw-medium text-light mb-2 d-none">
                                                        SD657HJ123456789
                                                    </p>
                                                    <p className="fs-16 fw-medium text-light mb-2">Total Balance</p>
                                                    <h4 className="fs-24 fw-bold ff-secondary text-light mb-0">
                                                        2567.98 BTC
                                                    </h4>
                                                </div>
                                            </div>
                                            {/* end card body */}
                                        </div>
                                        {/* end card */}
                                    </div>
                                    {/* end col */}
                                    <div className="col-xl-3 col-md-6 wallet-card">
                                        {/* card */}
                                        <div className="card card-animate card-height-100">
                                            <div className="card-body d-flex flex-column">
                                                <div className="d-flex align-items-center gap-2 mb-5">
                                                    <div className="avatar-xs flex-shrink-0 mb-1">
                                                        <span className="avatar-title bg-primary-subtle rounded fs-3">
                                                            <i className="bx bx-dollar-circle text-primary"></i>
                                                        </span>
                                                    </div>
                                                    <p className="fs-16 fw-medium mb-0">
                                                        USD
                                                    </p>
                                                </div>
                                                <div className="d-flex align-items-end justify-content-between mt-auto">
                                                    <div>
                                                        <h4 className="fs-24 fw-bold ff-secondary mb-0">
                                                            <span className="counter-value"
                                                                  data-target="2567.98">0</span>
                                                            USD
                                                        </h4>
                                                    </div>
                                                </div>
                                            </div>
                                            {/* end card body */}
                                        </div>
                                        {/* end card */}
                                    </div>
                                    {/* end col */}
                                    <div className="col-xl-3 col-md-6 wallet-card">
                                        {/* card */}
                                        <div className="card card-animate card-height-100">
                                            <div className="card-body d-flex flex-column">
                                                <div className="d-flex align-items-center gap-2 mb-5">
                                                    <div className="avatar-xs flex-shrink-0 mb-1">
                                                        <span className="avatar-title bg-primary-subtle rounded fs-3">
                                                            <i
                                                                className="bx bx-euro text-primary fs-20 border border-2 border-primary rounded-circle"></i>
                                                        </span>
                                                    </div>
                                                    <p className="fs-16 fw-medium mb-0">
                                                        EUR
                                                    </p>
                                                </div>
                                                <div className="d-flex align-items-end justify-content-between mt-auto">
                                                    <div>
                                                        <h4 className="fs-24 fw-bold ff-secondary mb-0">
                                                            <span className="counter-value"
                                                                  data-target="2567.98">0</span>
                                                            EUR
                                                        </h4>
                                                    </div>
                                                </div>
                                            </div>
                                            {/* end card body */}
                                        </div>
                                        {/* end card */}
                                    </div>
                                    {/* end col */}
                                    <div className="col-xl-3 col-md-6 wallet-card">
                                        {/* card */}
                                        <div className="card card-animate card-height-100">
                                            <div className="card-body d-flex flex-column">
                                                <div className="d-flex align-items-center gap-2 mb-5">
                                                    <div className="avatar-xs flex-shrink-0 mb-1">
                                                        <span className="avatar-title bg-primary-subtle rounded fs-3">
                                                            <i
                                                                className="bx bx-euro text-primary fs-20 border border-2 border-primary rounded-circle"></i>
                                                        </span>
                                                    </div>
                                                    <p className="fs-16 fw-medium mb-0">
                                                        EUR
                                                    </p>
                                                </div>
                                                <div className="d-flex align-items-end justify-content-between mt-auto">
                                                    <div>
                                                        <h4 className="fs-24 fw-bold ff-secondary mb-0">
                                                            <span className="counter-value"
                                                                  data-target="2567.98">0</span>
                                                            EUR
                                                        </h4>
                                                    </div>
                                                </div>
                                            </div>
                                            {/* end card body */}
                                        </div>
                                        {/* end card */}
                                    </div>
                                    {/*end col */}
                                </div>
                                {/* end row */}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default WalletIntegrationPage;