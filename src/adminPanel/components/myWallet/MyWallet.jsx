import React, {useState} from 'react';
import "./myWallet.css";

const MyWallet = () => {
    const [isBalanceVisible, setIsBalanceVisible] = useState(false);

    const toggleBalanceVisibility = () => {
        setIsBalanceVisible((prev) => !prev);
    };

    return (
        <div className="col-xl-3">
            {/* Card --> */}
            <div className="card card-height-100">
                <div className="card-body">
                    <div className="d-flex align-items-center">
                        <div className="flex-grow-1 overflow-hidden">
                            <h4 className="fs-24 fs_md-18 fw-bold mb-0">My Wallet</h4>
                        </div>
                        <div className="flex-shrink-0">
                            <button
                                className="btn btn-outline-secondary waves-effect waves-light mb-0">
                                View all
                                <i className="ri-arrow-right-up-line align-middle"></i>
                            </button>
                        </div>
                    </div>
                    <div className="wallet-card-inner">
                        <div className="d-flex align-items-center gap-3 mb-3">
                            <p className="fs-16 fw-medium mb-0">Wallet Address</p>
                            <i
                                className={`fs-16 align-middle cursor-pointer ${isBalanceVisible ? 'ri-eye-off-line' : 'ri-eye-line'}`}
                                onClick={toggleBalanceVisibility}
                                aria-label="Toggle balance visibility"
                            />

                        </div>
                        <div>
                            <p className="fs-16 fw-medium mb-2">Total Balance</p>
                            <h4
                                id="balance-show"
                                className={`fs-24 fw-bold ff-secondary text-light mb-0 ${isBalanceVisible ? 'd-none' : ''}`}
                            >
                                2567.98 USD
                            </h4>
                            <h4
                                id="balance-hide"
                                className={`fs-24 fw-bold ff-secondary text-light mb-0 ${isBalanceVisible ? '' : 'd-none'}`}
                            >
                                ********
                            </h4>
                        </div>
                    </div>
                    <div className="d-grid gap-2">
                        <button
                            className="btn btn-outline-secondary waves-effect waves-light mb-0">
                            <i className="ri-add-line align-middle"></i> Add New Wallet
                        </button>
                    </div>
                </div>
            </div>
            {/* End card --> */}
        </div>
    );
};

export default MyWallet;
