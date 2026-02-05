import React, {useEffect, useState} from 'react';
import "./graphApiStatus.css";

const GraphApiStatus = () => {
    const [highlightIndex] = useState(45); // Highlight index
    const [barData, setBarData] = useState([]);
    const [barsToShow, setBarsToShow] = useState(30); // Default bars for larger screens

    useEffect(() => {
        // Generate sample data
        const generateData = () =>
            Array.from({length: 90}, () => ({
                value: Math.floor(Math.random() * 90) + 1,
            }));
        setBarData([generateData(), generateData(), generateData()]);

        // Update the number of bars based on screen size
        const updateBarsToShow = () => {
            if (window.innerWidth <= 360) {
                setBarsToShow(25); // Mobile: 25 bars
            } else if (window.innerWidth <= 768) {
                setBarsToShow(35); // tablet: 35 bars
            } else if (window.innerWidth <= 1024) {
                setBarsToShow(40); // laptop: 40 bars
            } else {
                setBarsToShow(60); // Desktop: 60 bars
            }
        };

        updateBarsToShow(); // Initial call
        window.addEventListener("resize", updateBarsToShow);

        return () => window.removeEventListener("resize", updateBarsToShow);
    }, []);

    const BarChart = ({data, highlightIndex}) => (
        // <div className="bar-chart-container">
        <div className="bar-chart">
            {data.slice(0, barsToShow).map((item, index) => (
                <div
                    key={index}
                    className={`bar ${index === highlightIndex ? "highlight" : ""}`}
                    style={{height: `${item.value}px`}}
                    title={item.value} // Tooltip with value
                >
                    <span>{item.value}</span>
                </div>
            ))}
        </div>
        // </div>
    );

    return (
        <div className="graph-area graph-2 pt--100 pb--100 pt_sm--50 pb_sm--50">
            <div className="container">
                <div className="row">
                    <div className="col-12">
                        <div className="graph-title-wrapper">
                            <select
                                className="status-selector form-select"
                                aria-label="Currency Selector"
                            >
                                <option value="Analytics" selected>
                                    Analytics
                                </option>
                                <option value="USD">USD</option>
                                <option value="EUR">EUR</option>
                                <option value="GBP">GBP</option>
                            </select>
                            <div className="graph-date">
                                <button className="btn btn-previous">
                                    <i className="far fa-chevron-left"></i>
                                </button>
                                <p>August 2024 to October 2024</p>
                                <button className="btn btn-next disabled">
                                    <i className="far fa-chevron-right"></i>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="row">
                    {barData.map((data, index) => (
                        <div className="col-md-12" key={index}>
                            <div className="card mb-3">
                                <div className="card-content">

                                    <div className="graph-top">
                                        <a className="title"> Analytics</a>
                                        <p className="subtitle">100%</p>
                                    </div>
                                    <BarChart data={data} highlightIndex={highlightIndex}/>

                                </div>
                            </div>
                        </div>
                    ))}
                </div>
                <div className="incident-history d-grid gap-2">
                    <button className="btn btn-outline-primary">Current Status</button>
                </div>
            </div>
        </div>
    );
};

export default GraphApiStatus;
