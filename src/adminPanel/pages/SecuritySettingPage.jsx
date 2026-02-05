import React, {useState} from 'react';
import {Formik, Field, Form, ErrorMessage} from 'formik';
import * as Yup from 'yup';

// Reusable component for IP address items
const AddressItem = ({address, onDelete}) => (
    <div className="address-list border-bottom pb-1 d-flex justify-content-between align-items-center">
        <p className="text-dark fs-16 fw-medium mb-0">{address}</p>
        <div className="avatar-xxs flex-shrink-0 mb-1">
            <span
                className="avatar-title bg-danger-subtle rounded fs-16 cursor-pointer"
                onClick={onDelete}
            >
                <i className="bx bx-trash text-danger"></i>
            </span>
        </div>
    </div>
);

const SecuritySettingPage = () => {
    const [ipAddresses, setIpAddresses] = useState([
        "192.168.1.1",
        "192.168.1.2",
        "192.168.1.3",
    ]);

    const handleSave = (values, {resetForm}) => {
        setIpAddresses([...ipAddresses, values.newIpAddress]);
        resetForm(); // Clear input field after submission
    };

    return (
        <div className="main-content">
            <div className="page-content bg-light min-vh-100">
                <div className="container-fluid">
                    <div className="row">
                        <div className="col">
                            <div className="h-100">
                                <div className="row g-3">
                                    <div className="col-xl-6">
                                        <div className="card">
                                            <div className="card-body p-32 p_sm-16">
                                                <div className="row g-3">
                                                    {/* Header */}
                                                    <div className="col-xl-12">
                                                        <div className="d-flex">
                                                            <div className="flex-grow-1">
                                                                <h4 className="fs-20 fw-bold mb-1">Withdrawal
                                                                    Restrictions</h4>
                                                                <p className="text-dark fs-16 fw-medium mb-0">
                                                                    A brief description
                                                                </p>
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

                                                    {/* Formik Form */}
                                                    <Formik
                                                        initialValues={{newIpAddress: ''}}
                                                        validationSchema={Yup.object({
                                                            newIpAddress: Yup.string()
                                                                .matches(
                                                                    /^(25[0-5]|2[0-4][0-9]|[0-1]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[0-1]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[0-1]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[0-1]?[0-9][0-9]?)$/,
                                                                    'Invalid IP address'
                                                                )
                                                                .required('IP address is required'),
                                                        })}
                                                        onSubmit={handleSave}
                                                    >
                                                        {({isSubmitting}) => (
                                                            <Form>
                                                                {/* Input Field */}
                                                                <div className="col-xl-12">
                                                                    <Field
                                                                        name="newIpAddress"
                                                                        type="text"
                                                                        className="form-control custom-input"
                                                                        placeholder="Enter IP Address"
                                                                    />
                                                                    <ErrorMessage
                                                                        name="newIpAddress"
                                                                        component="div"
                                                                        className="text-danger mt-1"
                                                                    />
                                                                </div>

                                                                {/* Save Button */}
                                                                <div className="col-xl-12 mt-3">
                                                                    <button
                                                                        type="submit"
                                                                        className="btn btn-primary py-2"
                                                                        disabled={isSubmitting}
                                                                    >
                                                                        Save
                                                                    </button>
                                                                </div>
                                                            </Form>
                                                        )}
                                                    </Formik>

                                                    {/* IP Address List */}
                                                    <div className="col-xl-12 mt-3">
                                                        {ipAddresses.map((address, index) => (
                                                            <AddressItem
                                                                key={index}
                                                                address={address}
                                                                onDelete={() => setIpAddresses(ipAddresses.filter((ip) => ip !== address))}
                                                            />
                                                        ))}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SecuritySettingPage;
