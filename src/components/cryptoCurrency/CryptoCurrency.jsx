import React from "react";
import "./cryptoCurrency.css";

const supportedCryptos = [
  { name: "Bitcoin", symbol: "BTC", iconClass: "fab fa-bitcoin" },
  { name: "Bitcoin", symbol: "BTC", iconClass: "fab fa-bitcoin" },
  { name: "Bitcoin", symbol: "BTC", iconClass: "fab fa-bitcoin" },
  { name: "Bitcoin", symbol: "BTC", iconClass: "fab fa-bitcoin" },
  { name: "Bitcoin", symbol: "BTC", iconClass: "fab fa-bitcoin" },
  { name: "Bitcoin", symbol: "BTC", iconClass: "fab fa-bitcoin" },
  { name: "Bitcoin", symbol: "BTC", iconClass: "fab fa-bitcoin" },
  { name: "Bitcoin", symbol: "BTC", iconClass: "fab fa-bitcoin" },
  { name: "Bitcoin", symbol: "BTC", iconClass: "fab fa-bitcoin" },
  { name: "Bitcoin", symbol: "BTC", iconClass: "fab fa-bitcoin" },
  { name: "Bitcoin", symbol: "BTC", iconClass: "fab fa-bitcoin" },
  { name: "Bitcoin", symbol: "BTC", iconClass: "fab fa-bitcoin" },
  { name: "Bitcoin", symbol: "BTC", iconClass: "fab fa-bitcoin" },
  { name: "Bitcoin", symbol: "BTC", iconClass: "fab fa-bitcoin" },
  { name: "Bitcoin", symbol: "BTC", iconClass: "fab fa-bitcoin" },
  { name: "Bitcoin", symbol: "BTC", iconClass: "fab fa-bitcoin" },
  { name: "Bitcoin", symbol: "BTC", iconClass: "fab fa-bitcoin" },
  { name: "Bitcoin", symbol: "BTC", iconClass: "fab fa-bitcoin" },
  { name: "Bitcoin", symbol: "BTC", iconClass: "fab fa-bitcoin" },
  { name: "Bitcoin", symbol: "BTC", iconClass: "fab fa-bitcoin" },
  { name: "Bitcoin", symbol: "BTC", iconClass: "fab fa-bitcoin" },
  { name: "Bitcoin", symbol: "BTC", iconClass: "fab fa-bitcoin" },
  { name: "Bitcoin", symbol: "BTC", iconClass: "fab fa-bitcoin" },
  { name: "Bitcoin", symbol: "BTC", iconClass: "fab fa-bitcoin" },
];

const CryptoCurrency = () => {
  return (
    <div className="crypto-curr-area bg-color-white pb--100 pb_sm--50">
      <div className="container">
        <div className="crypto-curr-area-item">
          <div className="row">
            <div className="col-lg-7 mx-auto">
              <div className="section-title-wrapper">
                <h2 className="title">Supported Cryptocurrencies</h2>
              </div>
            </div>
          </div>
          <div className="row">
            {supportedCryptos.map((crypto, index) => (
              <div
                className={`col-lg-2 col-md-4 col-6 crypto-card card-${
                  (index % 6) + 1
                }`}
                key={index}
              >
                <div className="card">
                  <div className="card-body">
                    <span className="bitcoin-icon">
                      <i className={crypto.iconClass} />
                    </span>
                    <h3>
                      {crypto.name} <br />
                      {crypto.symbol}
                    </h3>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CryptoCurrency;
