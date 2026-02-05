import React from 'react';
import Summary from "../components/summaryOverview/Summary.jsx";
import TransactionHistory from "../components/transactionHistroyOverview/TransactionHistory.jsx";


const OverviewPage = () => {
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
                                </div>

                                {/* Row 2 */}
                                <div className="row">
                                    <TransactionHistory/>
                                </div>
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

export default OverviewPage;