import React from 'react';
import Summary from "../components/summaryComponent/Summary.jsx";
import MyWallet from "../components/myWallet/MyWallet.jsx";
import PopularCurrency from "../components/popularCurrency/PopularCurrency.jsx";
import TransactionHistory from "../components/transactionHistory/TransactionHistory.jsx";
import ChatToggle from "../components/chatToggle/ChatToggle.jsx";
import PaymentStatus from "../components/paymentStatus/PaymentStatus.jsx";


const IndexAdminPage = () => {
    return (
        <>
            <div className="main-content">
                <div className="page-content bg-light">
                    <div className="container-fluid">
                        <div className="row">
                            <div className="col">
                                <div className="h-100">
                                    {/*Row 1*/}
                                    <div className="row">
                                        <Summary/>
                                        <MyWallet/>
                                    </div>

                                    {/*Row 2*/}
                                    <div className="row">
                                        <PopularCurrency/>
                                        <PaymentStatus/>
                                    </div>

                                    {/*Row 3*/}
                                    <div className="row">
                                        <TransactionHistory/>
                                    </div>
                                </div>
                                {/*end .h-100-->*/}
                            </div>
                            {/*end col -->*/}
                        </div>
                    </div>
                    {/*container-fluid -->*/}
                </div>
            </div>
            <ChatToggle/>
        </>
    );
};

export default IndexAdminPage;