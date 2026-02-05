import React, {useState} from "react";
import "./hero.css";
import {Link} from "react-router-dom";
import converterImg from "../../assets/images/imgs/converter.png";

const Hero = () => {
    const [fromAmount, setFromAmount] = useState("");
    const [fromCurrency, setFromCurrency] = useState("USD");
    const [toAmount, setToAmount] = useState("");
    const [toCurrency, setToCurrency] = useState("EUR");
    const [isSwapping, setIsSwapping] = useState(false); // State for swap animation
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleExchange = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        if (!fromAmount || !fromCurrency || !toCurrency) {
            setError("Please fill in all fields.");
            setLoading(false);
            return;
        }

        try {
            const response = await fetch(
                `https://api.exchangerate-api.com/v4/latest/${fromCurrency}`
            );
            const data = await response.json();

            if (data && data.rates) {
                const rate = data.rates[toCurrency];
                if (rate) {
                    setToAmount((fromAmount * rate).toFixed(2));
                } else {
                    setError("Conversion rate not available for selected currencies.");
                }
            } else {
                setError("Failed to fetch exchange rates.");
            }
        } catch (err) {
            setError("An error occurred. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    const handleSwap = () => {
        setIsSwapping(true);

        // Swap values
        setTimeout(() => {
            setFromAmount(toAmount);
            setToAmount(fromAmount);
            setFromCurrency(toCurrency);
            setToCurrency(fromCurrency);

            // End swap animation
            setIsSwapping(false);
        }, 300); // Duration of rotation animation
    };

    return (
        <div className="breadcrumb-area bg-color-white">
            <div className="breadcrumb-content-area pb--100 pb_md--50 pb_sm--50">
                <div className="container position-relative">
                    <div className="row">
                        <div className="col-lg-5">
                            <div className="breadcrumb">
                                <ul className="breadcrumb-list text-left">
                                    <li className="breadcrumb-item">
                                        <Link to="/">Home</Link>
                                    </li>
                                    <li className="breadcrumb-item active">Conversion Rate Status</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                    <div className="row align-items-center">
                        <div className="col-lg-5">
                            <div className="section-title-wrapper">
                                <h2 className="title">Crypto <span>Converter</span> and <span>Calculator</span></h2>
                                <p className="stitle">
                                    Cryptocurrency converter is a tool that you can use to easily convert one currency
                                    into another. Use our online crypto calculator for quick and efficient conversion
                                    between various cryptocurrencies.
                                </p>
                            </div>
                        </div>
                        <div className="col-lg-7">
                            <div className="currency-exchange-form ms-lg-auto mt-lg-0 mt-4">
                                <form onSubmit={handleExchange}>
                                    <div className="row align-items-center">
                                        <div className="col-md-6">
                                            <input
                                                type="number"
                                                className="form-control"
                                                placeholder="From Amount"
                                                value={fromAmount}
                                                onChange={(e) => setFromAmount(e.target.value)}
                                            />
                                        </div>
                                        <div className="col-md-6">
                                            <select
                                                className="form-select"
                                                value={fromCurrency}
                                                onChange={(e) => setFromCurrency(e.target.value)}
                                            >
                                                <option value="USD">USD</option>
                                                <option value="EUR">EUR</option>
                                                <option value="GBP">GBP</option>
                                            </select>
                                        </div>
                                        <div className="col-md-12 text-center">
                                            <span
                                                className="swap-icon bg-light d-inline-flex justify-content-center align-items-center rounded"
                                                onClick={handleSwap}
                                                style={{cursor: "pointer"}}
                                            >
                                                <i className={`fas fa-sort-alt swap-icon--icon  ${isSwapping ? "rotating" : ""}`}></i>
                                            </span>
                                        </div>
                                        <div className="col-md-6">
                                            <input
                                                type="text"
                                                className="form-control"
                                                placeholder="To Amount"
                                                value={toAmount}
                                                readOnly
                                            />
                                        </div>
                                        <div className="col-md-6">
                                            <select
                                                className="form-select"
                                                value={toCurrency}
                                                onChange={(e) => setToCurrency(e.target.value)}
                                            >
                                                <option value="USD">USD</option>
                                                <option value="EUR">EUR</option>
                                                <option value="GBP">GBP</option>
                                            </select>
                                        </div>
                                    </div>
                                    {error && <p className="text-danger mt-2">{error}</p>}
                                    <div className="row">
                                        <div className="col text-center">
                                            <button type="submit" className="btn btn-primary" disabled={loading}>
                                                {loading ? "Converting..." : "Exchange Now"}
                                            </button>
                                        </div>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                    <div className="bg-img d-none d-lg-block">
                        <img src={converterImg} className="img-fluid" alt="converter image" draggable="false"/>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Hero;
