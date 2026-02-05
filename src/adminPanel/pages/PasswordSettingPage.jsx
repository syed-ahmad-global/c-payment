import React from 'react';
import {Formik, Form, Field, ErrorMessage} from 'formik';
import * as Yup from 'yup';
import {toast, ToastContainer} from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const PasswordSettingPage = () => {
    // Validation schema
    const validationSchema = Yup.object().shape({
        oldPassword: Yup.string()
            .required('Old Password is required')
            .min(6, 'Password must be at least 6 characters long'),
        newPassword: Yup.string()
            .required('New Password is required')
            .min(6, 'Password must be at least 6 characters long'),
        confirmNewPassword: Yup.string()
            .oneOf([Yup.ref('newPassword'), null], 'Passwords must match')
            .required('Confirm New Password is required'),
    });

    // Initial form values
    const initialValues = {
        oldPassword: '',
        newPassword: '',
        confirmNewPassword: '',
    };

    // Form submission handler
    const handleSubmit = async (values, {setSubmitting, resetForm}) => {
        try {
            setSubmitting(true);
            console.log("Form Submitted:", values);
            // Simulate a network request (replace with real API call)
            await new Promise((resolve) => setTimeout(resolve, 2000));
            toast.success("Password changed successfully!");
            resetForm();
        } catch (error) {
            toast.error("Something went wrong. Please try again.");
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="main-content">
            <div className="page-content bg-light min-vh-100">
                <div className="container-fluid">
                    <div className="row">
                        <div className="col">
                            <div className="h-100">
                                <div className="row">
                                    <div className="col-12 mb-3 pb-1">
                                        <div className="d-flex align-items-lg-center flex-lg-row flex-column">
                                            <div className="flex-grow-1">
                                                <h4 className="fs-24 fw-bold">Password</h4>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-xl-6 col-md-8">
                                        <div className="card w-550">
                                            <div className="card-body p-32 p_sm-16">
                                                <Formik
                                                    initialValues={initialValues}
                                                    validationSchema={validationSchema}
                                                    onSubmit={handleSubmit}
                                                >
                                                    {({isSubmitting}) => (
                                                        <Form>
                                                            <div className="row g-3">
                                                                <div className="col-xl-12">
                                                                    <Field
                                                                        type="password"
                                                                        name="oldPassword"
                                                                        className="form-control custom-input"
                                                                        placeholder="Old Password"
                                                                    />
                                                                    <ErrorMessage
                                                                        name="oldPassword"
                                                                        component="div"
                                                                        className="text-danger"
                                                                    />
                                                                </div>
                                                                <div className="col-xl-12">
                                                                    <Field
                                                                        type="password"
                                                                        name="newPassword"
                                                                        className="form-control custom-input"
                                                                        placeholder="New Password"
                                                                    />
                                                                    <ErrorMessage
                                                                        name="newPassword"
                                                                        component="div"
                                                                        className="text-danger"
                                                                    />
                                                                </div>
                                                                <div className="col-xl-12">
                                                                    <Field
                                                                        type="password"
                                                                        name="confirmNewPassword"
                                                                        className="form-control custom-input"
                                                                        placeholder="Confirm New Password"
                                                                    />
                                                                    <ErrorMessage
                                                                        name="confirmNewPassword"
                                                                        component="div"
                                                                        className="text-danger"
                                                                    />
                                                                </div>
                                                                <div className="col-xl-12 d-grid gap-2 mt-4">
                                                                    <button
                                                                        type="submit"
                                                                        className="btn btn-primary btn-animation waves-effect waves-light fs-16 fw-bold"
                                                                        disabled={isSubmitting}
                                                                    >
                                                                        {isSubmitting ? 'Saving...' : 'Save'}
                                                                    </button>
                                                                </div>
                                                            </div>
                                                        </Form>
                                                    )}
                                                </Formik>
                                                <ToastContainer/>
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

export default PasswordSettingPage;