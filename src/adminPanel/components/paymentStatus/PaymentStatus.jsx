import React from 'react';
import {useLocation} from 'react-router-dom';
import "./paymentStatus.css";
import creditCard from "../../../assets/images/icons/credit_card.svg";
import DonutChart from "../apexChart/DonutChart.jsx";
import BarChart from "../apexChart/BarChart.jsx";

// Chart legend item component
const ChartLegendItem = ({bgColor, title, description, amount}) => (
    <div className="chart-legend-item">
        <div className="d-flex gap-2 flex-grow-1">
            <span className={bgColor}></span>
            <div>
                <h4 className="fs-20 fw-medium mb-0">{title}</h4>
                <p className="fs-12 text-muted mb-0">{description}</p>
            </div>
        </div>
        <div className="flex-shrink-0">
            <h3 className="fs-20 fw-bold">{amount}</h3>
        </div>
    </div>
);

const PaymentStatus = () => {
    const location = useLocation();
    const isIndexAdmin = location.pathname === "/index-admin"

    return (
        <div className="col-xl-4">
            <div className="card card-height-100 bg-transparent shadow-none">
                <div className="d-flex flex-wrap align-items-center justify-content-between mb-4">
                    <h4 className="fs-24 fw-bold mb-0">Payment Status</h4>
                    <button className="btn btn-outline-secondary waves-effect waves-light">
                        View All <i className="ri-arrow-right-up-line align-middle"></i>
                    </button>
                </div>
                <div className="card card-height-100">
                    <div className="card-body pb-2 d-flex flex-column justify-content-center">
                        <div className={isIndexAdmin ? `max-width-200` : ``}>
                            {isIndexAdmin ? (
                                <DonutChart
                                    className="position-relative"
                                    seriesData={[60, 30, 17, 17]}
                                    labels={['Confirmed', 'Cancelled', 'Failed', 'Pending']}
                                    colors={['#1CB066', '#EB1D40', '#F5D849', '#A1A1A1']}
                                >
                                    <img
                                        src={creditCard}
                                        alt="Credit card in center of the chart"
                                        className="chart-center-image position-absolute top-50 start-50 translate-middle"
                                    />
                                </DonutChart>
                            ) : (
                                <BarChart
                                    className=""
                                    seriesData={[
                                        {name: "Confirmed", data: [42]},
                                        {name: "Cancelled", data: [22]},
                                        {name: "Failed", data: [33]},
                                        {name: "Pending", data: [22]},
                                    ]}
                                    colors={['#1CB066', '#EB1D40', '#F5D849', '#A1A1A1']}
                                />
                            )}
                        </div>
                        <div className="chart-legend mt-3">
                            <ChartLegendItem
                                bgColor="bg-success"
                                title="Confirmed"
                                description="No. of transactions"
                                amount="345.76 USD"
                            />
                            <ChartLegendItem
                                bgColor="bg-danger"
                                title="Cancelled"
                                description="No. of transactions"
                                amount="345.76 USD"
                            />
                            <ChartLegendItem
                                bgColor="bg-warning"
                                title="Failed"
                                description="No. of transactions"
                                amount="345.76 USD"
                            />
                            <ChartLegendItem
                                bgColor="bg-secondary"
                                title="Pending"
                                description="No. of transactions"
                                amount="345.76 USD"
                            />
                        </div>
                    </div>
                    <div className="card-footer align-items-center d-flex">
                        <p className="text-muted mb-0 flex-grow-1">Last 7 Days</p>
                        <div className="flex-shrink-0">
                            <p className="text-muted mb-0">Updated Sep 06, 09:00</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PaymentStatus;
