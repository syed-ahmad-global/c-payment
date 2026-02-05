import React from "react";
import {ErrorMessage, Field, Form, Formik} from "formik";
import * as Yup from "yup";
import "react-toastify/dist/ReactToastify.css";
import {toast, ToastContainer} from "react-toastify";
import "../App.css"
import {Link, useNavigate} from "react-router-dom";
import logoImg from "../assets/images/logo/logoSquare.png";

// Validation schema using Yup
const validationSchema = Yup.object().shape({
    email: Yup.string()
        .email("Invalid email address")
        .required("Email is required"),
});

const ForgotPasswordPage = () => {
    const navigate = useNavigate()
    const initialValues = {
        email: "",
    };

    const handleSubmit = async (values, {setSubmitting, resetForm}) => {
        try {
            setSubmitting(true);
            console.log("Form Submitted:", values);
            // Simulate a network request (replace with real API call)
            await new Promise((resolve) => setTimeout(resolve, 2000));
            toast.success("Your message has been sent successfully!");
            navigate("/new-password");
            resetForm();
        } catch (error) {
            toast.error("Something went wrong. Please try again.");
        } finally {
            setSubmitting(false);
        }
    };


    return (
        <div className="auth-page-wrapper py-5 d-flex justify-content-center align-items-center min-vh-100">
            {/* Auth Page Content */}
            <div className="auth-page-content overflow-hidden pt-lg-5">
                <div className="container">
                    <div className="row justify-content-center">
                        <div className="" style={{minWidth: '450px'}}>
                            <div className="card mt-4 card-bg-fill rounded-16">
                                <div className="card-body p-32 p_sm-20">
                                    <div className="text-center">
                                        <img src={logoImg} height="60" alt="Logo" draggable="false"/>
                                    </div>
                                    <div className="mt-4">
                                        <h5 className="text-dark fs-3 fw-bold">Forgot Password
                                        </h5>
                                    </div>
                                    <div className="py-2 mt-4">
                                        <Formik
                                            initialValues={initialValues}
                                            validationSchema={validationSchema}
                                            onSubmit={handleSubmit}
                                        >
                                            {({isValid, dirty, errors, touched, isSubmitting}) => (
                                                <Form>
                                                    {/* Email Field */}
                                                    <div className="mb-3">
                                                        <Field
                                                            type="email"
                                                            name="email"
                                                            className={`form-control ${
                                                                errors.email && touched.email
                                                                    ? "is-invalid"
                                                                    : ""
                                                            }`}
                                                            placeholder="Email Address"
                                                        />
                                                        <ErrorMessage
                                                            name="email"
                                                            component="div"
                                                            className="text-danger fs-11"
                                                        />
                                                    </div>


                                                    {/* Submit Button */}
                                                    <div className="d-grid gap-2 mt--25">
                                                        <button
                                                            type="submit"
                                                            className={`btn btn-primary d-flex align-items-center justify-content-center ${
                                                                !isValid || !dirty ? "cursor-not-allowed" : ""
                                                            } ${isSubmitting ? "btn-loading" : ""}`}
                                                            disabled={!isValid || !dirty || isSubmitting}
                                                            aria-disabled={!isValid || !dirty || isSubmitting}
                                                        >
                                                            {isSubmitting ? (
                                                                <>
                                                            <span
                                                                className="spinner-border spinner-border-sm me-2"
                                                                role="status"
                                                                aria-hidden="true"
                                                            ></span>
                                                                    Sending...
                                                                </>
                                                            ) : (
                                                                "Send"
                                                            )}
                                                        </button>
                                                    </div>

                                                    {/* Already have an account */}
                                                    <div className="mt-2 text-center">
                                                        <Link
                                                            to="/sign-in"
                                                            className="text-primary-custom text-muted fw-bold mb-0"
                                                        >
                                                            Go Back
                                                        </Link>
                                                    </div>
                                                </Form>
                                            )}
                                        </Formik>
                                    </div>
                                </div>
                                {/* End Card Body */}
                            </div>
                            {/* End Card */}
                        </div>
                    </div>
                </div>
            </div>
            <ToastContainer/>
        </div>
    );
};

export default ForgotPasswordPage;