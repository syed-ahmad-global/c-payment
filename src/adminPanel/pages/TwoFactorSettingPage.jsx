import React from 'react';

const AuthenticationMethodCard = ({iconClass, title, description, buttonText}) => (
    <div className="card border border-secondary shadow-none">
        <div className="card-body p-16 d-flex gap-3">
            <div className="avatar-xs flex-shrink-0">
                <span className="avatar-title bg-primary-subtle rounded fs-3">
                    <i className={iconClass}></i>
                </span>
            </div>
            <div>
                <h4 className="fs-18 fw-bold mb-1">{title}</h4>
                <p className="text-dark fs-16 fw-medium mb-2">{description}</p>
                <button className="btn btn-primary py-2">{buttonText}</button>
            </div>
        </div>
    </div>
);

const TwoFactorSettingPage = () => {
    return (
        <main className="main-content">
            <div className="page-content bg-light min-vh-100">
                <div className="container-fluid">
                    <div className="row">
                        <div className="col">
                            <div className="h-100">
                                <header className="row">
                                    <div className="col-xl-6">
                                        <div className="mb-3 pb-1 d-flex align-items-lg-center">
                                            <div className="flex-grow-1">
                                                <h4 className="fs-24 fw-bold">Two - Factor Authentication (MFA)</h4>
                                            </div>
                                            <div className="form-check form-switch ms-2">
                                                <input
                                                    className="form-check-input code-switcher"
                                                    type="checkbox"
                                                    id="toggle-3"
                                                    defaultChecked
                                                />
                                            </div>
                                        </div>
                                    </div>
                                </header>
                                <section className="row">
                                    <div className="col-xl-6">
                                        <AuthenticationMethodCard
                                            iconClass="bx bx-mail-send text-primary"
                                            title="Mobile app authenticator"
                                            description="Use the authentication app like Google Authenticator on your device to retrieve codes."
                                            buttonText="Setup"
                                        />
                                        <AuthenticationMethodCard
                                            iconClass="bx bxl-google text-primary"
                                            title="Email"
                                            description="Receive verification code via email."
                                            buttonText="Setup"
                                        />
                                    </div>
                                </section>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
};

export default TwoFactorSettingPage;
