import React, {useState} from 'react';
import ReactApexChart from 'react-apexcharts';
import "./chart.css";

const DonutChart = ({seriesData, labels, colors}) => {
    const [state, setState] = useState({
        series: seriesData,
        options: {
            chart: {
                type: 'donut',
                height: 200,
            },
            plotOptions: {
                pie: {
                    donut: {
                        size: '0%',
                    },
                }
            },
            labels: labels,
            colors: colors,
            legend: {show: false},
            dataLabels: {enabled: false},
        },
    });

    return (
        <div className="donutChart-container">
            <ReactApexChart options={state.options} series={state.series} type="donut"/>
        </div>
    );
};

export default DonutChart;
