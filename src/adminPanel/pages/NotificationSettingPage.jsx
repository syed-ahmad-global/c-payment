import React from 'react';

const NotificationToggle = ({id, label, checked}) => (
    <li className="d-flex align-items-center justify-content-between cursor-pointer mb-4">
        <label htmlFor={id} className="fs-16 fw-bold mb-0">{label}</label>
        <div className="form-check form-switch ms-2">
            <input className="form-check-input code-switcher" type="checkbox" id={id} defaultChecked={checked}/>
        </div>
    </li>
);

const WebhookEventSelector = () => (
    <div className="select-inner">
        <select className="js-example-basic-single" name="webhook-url">
            <option selected>Event select for the Webhook URL</option>
            <option value="payment_completed">Payment Completed</option>
            <option value="payment_failed">Payment Failed</option>
            <option value="payment_pending">Payment Pending</option>
            <option value="order_created">Order Created</option>
            <option value="order_cancelled">Order Cancelled</option>
            <option value="order_shipped">Order Shipped</option>
            <option value="refund_initiated">Refund Initiated</option>
            <option value="refund_completed">Refund Completed</option>
            <option value="subscription_started">Subscription Started</option>
            <option value="subscription_cancelled">Subscription Cancelled</option>
        </select>
    </div>
);

const NotificationSettingPage = () => {
    return (
        <div className="main-content">
            <div className="page-content bg-light min-vh-100">
                <div className="container-fluid">
                    <div className="row">
                        <div className="col">
                            <div className="h-100">
                                {/* Email Notification Section */}
                                <div className="row">
                                    <div className="col-12 mb-3 pb-1">
                                        <div className="d-flex align-items-lg-center flex-lg-row flex-column">
                                            <div className="flex-grow-1">
                                                <h4 className="fs-24 fw-bold">Notification</h4>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-xl-6">
                                        <div className="card">
                                            <div className="card-body p-32 p_sm-16">
                                                <div className="row g-3">
                                                    <div className="col-xl-12">
                                                        <h4 className="fs-20 fw-bold">Email Notification</h4>
                                                    </div>
                                                    <div className="col-xl-12">
                                                        <ul className="list-type-none">
                                                            <NotificationToggle id="toggle-1"
                                                                                label="Payment Confirmation" checked/>
                                                            <NotificationToggle id="toggle-2"
                                                                                label="Transaction Updates"/>
                                                            <NotificationToggle id="toggle-3" label="System Alerts"/>
                                                        </ul>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Webhook Notification Section */}
                                <div className="row">
                                    <div className="col-12 mb-3 pb-1">
                                        <div className="d-flex align-items-lg-center flex-lg-row flex-column">
                                            <div className="flex-grow-1">
                                                <h4 className="fs-24 fw-bold">Webhook Notification</h4>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-xl-6">
                                        <div className="card">
                                            <div className="card-body p-32 p_sm-16">
                                                <div className="row g-3">
                                                    <div className="col-xl-12">
                                                        <input type="text" className="form-control custom-input"
                                                               id="url" placeholder="Enter the Webhook URL"/>
                                                    </div>
                                                    <div className="col-xl-12">
                                                        <WebhookEventSelector/>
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

export default NotificationSettingPage;
