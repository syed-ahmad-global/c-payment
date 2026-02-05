import React, {useState} from 'react';
import './exchangeRate.css';

import bitcoinIcon from '../../assets/images/icons/bitcoin.svg';
import usaFlagIcon from '../../assets/images/icons/usa.svg';

const ExchangeRate = () => {
    const [selectedCurrency, setSelectedCurrency] = useState("USD");

    const exchangeData = [
        {code: "BTC", name: "USD", rate: "23,6784", fee: "0.5%"},
        {code: "BTC", name: "USD", rate: "23,6784", fee: "0.5%"},
        {code: "BTC", name: "USD", rate: "23,6784", fee: "0.5%"},
        {code: "BTC", name: "USD", rate: "23,6784", fee: "0.5%"},
        {code: "BTC", name: "USD", rate: "23,6784", fee: "0.5%"},
        {code: "BTC", name: "USD", rate: "23,6784", fee: "0.5%"},
        {code: "BTC", name: "USD", rate: "23,6784", fee: "0.5%"},
        {code: "BTC", name: "USD", rate: "23,6784", fee: "0.5%"},
        {code: "BTC", name: "USD", rate: "23,6784", fee: "0.5%"},
        {code: "BTC", name: "USD", rate: "23,6784", fee: "0.5%"}
    ];

    const handleCurrencyChange = (event) => {
        setSelectedCurrency(event.target.value);
    };

    return (
        <div className="exchange-rates-area pt--100 pb--100 pt_sm--50 pb_sm--50">
            <div className="container">
                <div className="row align-items-center">
                    <div className="col-md-6">
                        <h2 className="section-title">List of Exchange Rates</h2>
                    </div>
                    <div className="col-lg-3 col-md-4 ms-auto">
                        <select
                            className="currency-selector form-select"
                            aria-label="Currency Selector"
                            value={selectedCurrency}
                            onChange={handleCurrencyChange}
                        >
                            <option value="USD">USD</option>
                            <option value="EUR">EUR</option>
                            <option value="GBP">GBP</option>
                        </select>
                    </div>
                </div>

                <div className="row">
                    <div className="col-lg-6 col-md-12 pe-lg-0 table-responsive">
                        <table className="table table-borderless exchange-rates-table table-1">
                            <thead>
                            <tr>
                                <th>Exchange Coins</th>
                                <th>Rates</th>
                                <th>Conversion Fee</th>
                            </tr>
                            </thead>
                            <tbody>
                            {exchangeData.map((item, index) => (
                                <tr key={index}>
                                    <td>
                                        <a href="#" className="currency-item">
                                                <span className="currency-icon">
                                                    <img
                                                        src={bitcoinIcon}
                                                        className="btc"
                                                        alt="Bitcoin Icon"
                                                    />
                                                    <img
                                                        src={usaFlagIcon}
                                                        className="usd"
                                                        alt="USA Flag Icon"
                                                    />
                                                </span>
                                            <span className="currency-code">{item.code}</span>
                                            <span className="currency-name">{item.name}</span>
                                        </a>
                                    </td>
                                    <td>{item.rate} {selectedCurrency}</td>
                                    <td>{item.fee}</td>
                                </tr>
                            ))}
                            </tbody>
                        </table>
                    </div>

                    <div className="col-lg-6 col-md-12 ps-lg-0 table-responsive">
                        <table className="table table-borderless exchange-rates-table table-2">
                            <thead>
                            <tr>
                                <th>Exchange Coins</th>
                                <th>Rates</th>
                                <th>Conversion Fee</th>
                            </tr>
                            </thead>
                            <tbody>
                            {exchangeData.map((item, index) => (
                                <tr key={index}>
                                    <td>
                                        <a href="#" className="currency-item">
                                                <span className="currency-icon">
                                                    <img
                                                        src={bitcoinIcon}
                                                        className="btc"
                                                        alt="Bitcoin Icon"
                                                    />
                                                    <img
                                                        src={usaFlagIcon}
                                                        className="usd"
                                                        alt="USA Flag Icon"
                                                    />
                                                </span>
                                            <span className="currency-code">{item.code}</span>
                                            <span className="currency-name">{item.name}</span>
                                        </a>
                                    </td>
                                    <td>{item.rate} {selectedCurrency}</td>
                                    <td>{item.fee}</td>
                                </tr>
                            ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ExchangeRate;
