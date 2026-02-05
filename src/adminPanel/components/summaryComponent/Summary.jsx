import React, {useEffect, useRef} from 'react';
import "./summary.css"

// Tab Data
const tabData = {
    daily: [
        {icon: 'bx-receipt', label: 'Total Transactions', growth: 2.45, value: 0, target: '2567.98'},
        {icon: 'bx-line-chart', label: 'Transactions Growth', growth: -2.45, value: 0, target: '2567.98'},
        {icon: 'bx-file', label: 'Total Invoice', growth: 2.45, value: 0, target: '2567.98'},
        {icon: 'bx-file', label: 'Pending Invoice', growth: 2.45, value: 0, target: '2567.98'},
    ],
    monthly: [
        {icon: 'bx-receipt', label: 'Total Transactions', growth: 2.55, value: 0, target: '3653.98'},
        {icon: 'bx-line-chart', label: 'Transactions Growth', growth: -2.55, value: 0, target: '3653.98'},
        {icon: 'bx-file', label: 'Total Invoice', growth: 2.55, value: 0, target: '3653.98'},
        {icon: 'bx-file', label: 'Pending Invoice', growth: 2.55, value: 0, target: '3653.98'},
    ],
    yearly: [
        {icon: 'bx-receipt', label: 'Total Transactions', growth: 2.69, value: 0, target: '6947.98'},
        {icon: 'bx-line-chart', label: 'Transactions Growth', growth: -2.69, value: 0, target: '6947.98'},
        {icon: 'bx-file', label: 'Total Invoice', growth: 2.69, value: 0, target: '6947.98'},
        {icon: 'bx-file', label: 'Pending Invoice', growth: 2.69, value: 0, target: '6947.98'},
    ],
};

// Card Component
const Card = ({icon, label, growth, value, target}) => {
    const counterRef = useRef(null);

    useEffect(() => {
        // Check if the ref element exists
        if (counterRef.current) {
            let counter = 0;
            const targetValue = parseFloat(target);

            // Animate the counter to the target value
            const interval = setInterval(() => {
                counter += targetValue / 100;
                if (counter >= targetValue) {
                    clearInterval(interval);
                    counter = targetValue; // Ensure it doesn't go over
                }
                counterRef.current.innerText = counter.toFixed(2);
            }, 20);

            return () => clearInterval(interval); // Cleanup on component unmount
        }
    }, [target]);

    return (
        <div className="col-xl-3 col-md-6">
            <div className="card card-animate">
                <div className="card-body d-flex flex-column">
                    <div className="d-flex align-items-center mb-5">
                        <div className="flex-grow-1 overflow-hidden">
                            <div className="avatar-xs flex-shrink-0 mb-1">
                                <span className="avatar-title bg-primary-subtle rounded fs-3">
                                    <i className={`bx ${icon} text-primary`}></i>
                                </span>
                            </div>
                            <p className="fs-14 fw-medium">{label}</p>
                        </div>
                    </div>
                    <div className="d-flex align-items-end justify-content-between mt-auto">
                        <div>
                            <span
                                className={`badge ${growth > 0 ? 'bg-success-subtle text-success' : 'bg-danger-subtle text-danger'} fs-14 mb-1`}>
                                {Math.abs(growth).toFixed(2)}%
                                <i className={`mdi mdi-trending-${growth > 0 ? 'up' : 'down'} fs-13 align-middle`}></i>
                            </span>
                            <h4 className="fs-24 fw-bold ff-secondary">
                                <span className="counter-value" ref={counterRef}>0</span> USD
                            </h4>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

// Nav Tabs Component
const NavTabs = () => (
    <div className="nav-tab-wrapper">
        <h4 className="fs-24 fw-bold mb-0">Summary</h4>
        <ul className="nav nav-pills nav-primary" role="tablist">
            <li className="nav-item waves-effect waves-light"
                role="presentation">
                <a className="nav-link active" data-bs-toggle="tab"
                   href="#daily"
                   role="tab" aria-selected="false" tabIndex="-1">Daily
                </a>
            </li>
            <li className="nav-item waves-effect waves-light"
                role="presentation">
                <a className="nav-link" data-bs-toggle="tab" href="#monthly"
                   role="tab" aria-selected="true">Monthly
                </a>
            </li>
            <li className="nav-item waves-effect waves-light"
                role="presentation">
                <a className="nav-link" data-bs-toggle="tab" href="#yearly"
                   role="tab" aria-selected="false" tabIndex="-1">Yearly
                </a>
            </li>
        </ul>
    </div>
)

// Tab Content Component
const TabContent = () => (
    <div className="tab-content text-muted">
        {/* Tab Pane Daily */}
        <div className="tab-pane active show" id="daily" role="tabpanel">
            <div className="row">
                {tabData.daily.map((card, index) => (
                    <Card
                        key={index}
                        icon={card.icon}
                        label={card.label}
                        growth={card.growth}
                        value={card.value}
                        target={card.target}
                    />
                ))}
            </div>
        </div>

        {/* Tab Pane Monthly */}
        <div className="tab-pane" id="monthly" role="tabpanel">
            <div className="row">
                {tabData.monthly.map((card, index) => (
                    <Card
                        key={index}
                        icon={card.icon}
                        label={card.label}
                        growth={card.growth}
                        value={card.value}
                        target={card.target}
                    />
                ))}
            </div>
        </div>

        {/* Tab Pane Yearly */}
        <div className="tab-pane" id="yearly" role="tabpanel">
            <div className="row">
                {tabData.yearly.map((card, index) => (
                    <Card
                        key={index}
                        icon={card.icon}
                        label={card.label}
                        growth={card.growth}
                        value={card.value}
                        target={card.target}
                    />
                ))}
            </div>
        </div>
    </div>
);

// Summary
const Summary = () => {
    return (
        <div className="col-xl-9">
            {/*Nav Tabs -->*/}
            <NavTabs/>
            {/*Tab Content -->*/}
            <TabContent/>
        </div>
    );
};

export default Summary;