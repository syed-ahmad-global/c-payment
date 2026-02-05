import React from "react";
import {Link} from 'react-router-dom'

const PageNotFound = () => {
    return (
        <div className="container text-center py-5">
            <div className="row justify-content-center">
                <div className="col-md-8">
                    <div className="not-found-icon mb-4">
                        <i className="fa fa-exclamation-triangle fa-6x text-warning" aria-hidden="true"/>
                    </div>
                    <h1 className="display-4">404 - Page Not Found</h1>
                    <p className="lead">
                        Oops! The page you are looking for doesn’t exist or has been moved.
                    </p>
                    <Link to="/" className="btn btn-primary mt-3">
                        <i className="fa fa-arrow-left me-2"/>
                        Go Back Home
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default PageNotFound;
