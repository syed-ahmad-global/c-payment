import React from 'react';
import Summary from "../components/summaryPayment/Summary.jsx";
import PaymentDetail from "../components/paymentDetail/PaymentDetail.jsx";

const PaymentPage = () => {
    return (
        <div className="main-content">
            <div className="page-content bg-light">
                <div className="container-fluid">
                    <div className="row">
                        <div className="col">
                            <div className="h-100">
                                {/* Row 1*/}
                                <div className="row">
                                    <Summary/>
                                </div>

                                {/* Row 2 */}
                                <div className="row">
                                    <PaymentDetail/>
                                </div>
                            </div>
                            {/*end .h-100*/}
                        </div>
                        {/*end col */}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PaymentPage;