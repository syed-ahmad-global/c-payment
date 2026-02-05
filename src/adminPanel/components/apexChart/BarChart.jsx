import React, {useState} from 'react';
import ReactApexChart from 'react-apexcharts';
import './chart.css';

const BarChart = ({seriesData, colors}) => {
    const [state, setState] = useState({
        series: seriesData,
        options: {
            chart: {
                type: 'bar',
                height: 100,
                stacked: true,
                toolbar: {show: false},
            },
            plotOptions: {
                bar: {
                    horizontal: true,
                    barHeight: '10%',
                    borderRadius: 5,
                    // borderRadiusApplication: 'around',
                    borderRadiusWhenStacked: 'first',
                },
            },
            colors: colors,
            stroke: {
                show: true,
                width: 2,
            },
            xaxis: {
                labels: {show: false},
                axisBorder: {show: false},
                axisTicks: {show: false},
            },
            yaxis: {
                labels: {show: false},
                axisBorder: {show: false},
                axisTicks: {show: false},
            },
            grid: {
                show: false,
                padding: {
                    left: 0,
                    right: 20,
                },
            },
            legend: {show: false},
            dataLabels: {enabled: false},
        },
    });

    return (
        <div className="barChart-container">
            <ReactApexChart options={state.options} series={state.series} type="bar"/>
        </div>
    );
};

export default BarChart;
