import React, {useEffect} from 'react';
import './graphArea.css';

const BarChart = ({data, chartId, highlightIndex}) => {
    useEffect(() => {
        const barChart = document.getElementById(chartId);
        const barBottomInfo = document.getElementById('bar-bottom-info');
        const crossIcon = barBottomInfo.querySelector('.cross-icon');
        const messageText = barBottomInfo.querySelector('.message-text');
        const dateElement = barBottomInfo.querySelector('.date');

        // Clear previous content
        barChart.innerHTML = '';

        data.forEach((item, index) => {
            const bar = document.createElement('div');
            bar.classList.add('bar');
            if (index === highlightIndex) {
                bar.classList.add('highlight');
            }

            const valueLabel = document.createElement('span');
            valueLabel.textContent = item.value;
            bar.appendChild(valueLabel);

            bar.addEventListener('mouseover', () => {
                dateElement.textContent = '21 August 2024';
                if (bar.classList.contains('highlight')) {
                    crossIcon.classList.add('red');
                    crossIcon.classList.remove('green');
                    messageText.textContent = '1 component had a major outage.';
                } else {
                    crossIcon.classList.add('green');
                    crossIcon.classList.remove('red');
                    messageText.textContent = '1 component is operating normally.';
                }
                barBottomInfo.style.display = 'flex';
            });

            bar.addEventListener('mouseleave', () => {
                barBottomInfo.style.display = 'none';
                dateElement.textContent = '';
                messageText.textContent = '';
                crossIcon.classList.remove('green', 'red');
            });

            barChart.appendChild(bar);
        });
    }, [data, chartId, highlightIndex]);

    return <div className="bar-chart" id={chartId}></div>;
};

const GraphArea = () => {
    const chartsData = Array.from({length: 3}, () =>
        Array.from({length: 90}, () => ({value: Math.floor(Math.random() * 90) + 1}))
    );

    return (
        <div className="graph-area pt--100 pb--100 pt_sm--50 pb_sm--50">
            <div className="container">
                <div className="row">
                    <div className="col-md-12">
                        <div className="card mb-3">
                            {chartsData.map((data, index) => (
                                <div className="card-content" key={index}>
                                    <div className="card-body">
                                        <div className="graph-top">
                                            <a className="title">
                                                <i className="fal fa-plus-square"></i> Analytics
                                            </a>
                                            <p className="subtitle">Operational</p>
                                        </div>
                                        <div className="bar-chart-container">
                                            <BarChart data={data} chartId={`bar-chart-${index + 1}`}
                                                      highlightIndex={45}/>
                                            <div id="bar-bottom-info" className="bar-bottom-info">
                                                <div className="date"></div>
                                                <div className="message">
                                         <span className="cross-icon">
                            <i className="fal fa-times"></i>
                          </span>
                                                    <span className="message-text"></span>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="graph-bottom">
                                            <p className="subtitle">90 days ago</p>
                                            <p className="subtitle-inner">
                                                <span>99.99 % uptime</span>
                                            </p>
                                            <p className="subtitle">Today</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default GraphArea;
