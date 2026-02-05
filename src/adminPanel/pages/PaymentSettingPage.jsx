import React from 'react';

const SelectField = ({label, description, options, name}) => (
    <div className="col-xl-12">
        <h4 className="fs-20 fw-medium mb-0">{label}</h4>
        <p className="text-muted fs-13 fw-medium mb-0">{description}</p>
        <div className="select-inner">
            <select className="js-example-basic-single" name={name}>
                {options.map((option, index) => (
                    <option key={index} value={option.value} selected={option.selected}>
                        {option.label}
                    </option>
                ))}
            </select>
        </div>
    </div>
);

const ToggleCard = ({title, description, toggleId}) => (
    <div className="card border border-secondary shadow-none mb-1">
        <div className="card-body p-16 d-flex justify-content-between gap-3">
            <div>
                <h4 className="fs-16 fw-bold">{title}</h4>
                <p className="text-dark fs-13 fw-medium mb-0">{description}</p>
            </div>
            <div className="form-check form-switch ms-2">
                <input className="form-check-input code-switcher" type="checkbox" id={toggleId}/>
            </div>
        </div>
    </div>
);

const PaymentSettingPage = () => {
    return (
        <main className="main-content">
            <div className="page-content bg-light">
                <section className="row">
                    <div className="col">
                        <div className="h-100">
                            <header className="row">
                                <div className="col-12 mb-3 pb-1">
                                    <div className="d-flex align-items-lg-center flex-lg-row flex-column">
                                        <div className="flex-grow-1">
                                            <h4 className="fs-24 fw-bold">Payment</h4>
                                        </div>
                                    </div>
                                </div>
                            </header>
                            <section className="row">
                                <div className="col-xl-6 col-md-8">
                                    <article className="card">
                                        <div className="card-body p-32 p_sm-16">
                                            <div className="row g-3">
                                                <SelectField
                                                    label="Accepted Cryptocurrency"
                                                    description="Lorem ipsum dolor sit amet consectetur."
                                                    name="accepted-currency"
                                                    options={[
                                                        {
                                                            label: 'Choose the accepted cryptocurrency or fiat currency',
                                                            value: '',
                                                            selected: true,
                                                        },
                                                        {label: 'Bitcoin (BTC)', value: 'bitcoin'},
                                                        {label: 'USD (USDC)', value: 'usd'},
                                                        {label: 'Ethereum (ETH)', value: 'ethereum'},
                                                    ]}
                                                />
                                                <SelectField
                                                    label="Preferred currency"
                                                    description="Lorem ipsum dolor sit amet consectetur."
                                                    name="preferred-currency"
                                                    options={[
                                                        {
                                                            label: 'Choose the preferred cryptocurrency or fiat currency',
                                                            value: '',
                                                            selected: true,
                                                        },
                                                        {label: 'Bitcoin (BTC)', value: 'bitcoin'},
                                                        {label: 'USD (USDC)', value: 'usd'},
                                                        {label: 'Ethereum (ETH)', value: 'ethereum'},
                                                    ]}
                                                />
                                            </div>
                                        </div>
                                    </article>
                                </div>
                            </section>
                            <section className="row">
                                <div className="col-xl-6 col-md-8">
                                    <article className="card">
                                        <div className="card-body p-32 p_sm-16">
                                            <div className="row g-3">
                                                <div className="col-xl-12">
                                                    <h4 className="fs-20 fw-medium">Network Fee Optimization</h4>
                                                </div>
                                                <ToggleCard
                                                    title="Optimize"
                                                    description="System automatically chooses between your outcome wallets based on the lowest network fee."
                                                    toggleId="toggle-optimize"
                                                />
                                                <ToggleCard
                                                    title="Don’t Optimize"
                                                    description="System sends the payment to the wallet of the currency sent or, if not added, to the first one in your Wallets list."
                                                    toggleId="toggle-dont-optimize"
                                                />
                                            </div>
                                        </div>
                                    </article>
                                </div>
                            </section>
                            <section className="row">
                                <div className="col-xl-6 col-md-8">
                                    <article className="card">
                                        <div className="card-body p-32 p_sm-16">
                                            <div className="row g-3">
                                                <div className="col-xl-12">
                                                    <h4 className="fs-20 fw-medium">Withdrawal fee paid by</h4>
                                                </div>
                                                <ToggleCard
                                                    title="Receiver"
                                                    description="Fee paid from withdrawal amount."
                                                    toggleId="toggle-receiver"
                                                />
                                                <ToggleCard
                                                    title="Sender"
                                                    description="Fee paid separately from the withdrawal amount and deducted from your balance."
                                                    toggleId="toggle-sender"
                                                />
                                            </div>
                                        </div>
                                    </article>
                                </div>
                            </section>
                        </div>
                    </div>
                </section>
            </div>
        </main>
    );
};

export default PaymentSettingPage;
