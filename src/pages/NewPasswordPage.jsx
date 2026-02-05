import React, {useState} from "react";
import {ErrorMessage, Field, Form, Formik} from "formik";
import * as Yup from "yup";
import "react-toastify/dist/ReactToastify.css";
import {toast, ToastContainer} from "react-toastify";
import "../App.css"
import eyeIcon from "../assets/images/icons/eye.svg"
import eyeSlashIcon from "../assets/images/icons/eyeSlash.svg"
import logoImg from "../assets/images/logo/logoSquare.png";
import {useNavigate} from "react-router-dom";

// Validation schema using Yup
const validationSchema = Yup.object().shape({
    password: Yup.string()
        .min(6, "Password must be at least 6 characters")
        .matches(/[A-Z]/, "Password must contain at least one uppercase letter")
        .matches(/\d.*\d/, "Password must contain at least two numbers")
        .required("Password is required"),
    confirmPassword: Yup.string()
        .oneOf([Yup.ref("password")], "Passwords must match")
        .required("Confirm Password is required"),
});

const NewPasswordPage = () => {
    const navigate = useNavigate()
    const initialValues = {
        password: "",
        confirmPassword: "",
    };

    const handleSubmit = async (values, {setSubmitting, resetForm}) => {
        try {
            setSubmitting(true);
            console.log("Form Submitted:", values);
            // Simulate a network request (replace with real API call)
            await new Promise((resolve) => setTimeout(resolve, 2000));
            toast.success("Password changed successfully!");
            navigate("/");
            resetForm();
        } catch (error) {
            toast.error("Something went wrong. Please try again.");
        } finally {
            setSubmitting(false);
        }
    };
    const [showPassword, setShowPassword] = useState(false);

    const togglePasswordVisibility = () => {
        setShowPassword(!showPassword);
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
                                        <h5 className="text-dark fs-3 fw-bold">Add New Password</h5>
                                    </div>
                                    <div className="py-2 mt-4">
                                        <Formik
                                            initialValues={initialValues}
                                            validationSchema={validationSchema}
                                            onSubmit={handleSubmit}
                                        >
                                            {({isValid, dirty, errors, touched, isSubmitting}) => (
                                                <Form>
                                                    {/* Password Field */}
                                                    <div className="mb-3">
                                                        <div className="position-relative auth-pass-inputgroup">
                                                            <Field
                                                                type={showPassword ? "text" : "password"}
                                                                name="password"
                                                                className={`form-control pe-5 ${
                                                                    errors.password && touched.password ? "is-invalid" : ""
                                                                }`}
                                                                placeholder="Password"
                                                                style={{paddingRight: "2.5rem"}} // Ensure space for the button
                                                            />
                                                            <ErrorMessage
                                                                name="password"
                                                                component="div"
                                                                className="text-danger fs-11 mt-1"
                                                            />
                                                            <button
                                                                type="button"
                                                                className="btn position-absolute top-50 end-0 translate-middle-y p-0 bg-transparent border-0 me-3"
                                                                onClick={togglePasswordVisibility}
                                                                aria-label={showPassword ? "Hide password" : "Show password"}
                                                                style={{right: "0.75rem"}} // Position button consistently
                                                            >
                                                                {showPassword ? (
                                                                    <img
                                                                        src={eyeIcon}
                                                                        draggable="false"
                                                                        alt="Hide password"
                                                                        width="20"
                                                                    />
                                                                ) : (
                                                                    <img
                                                                        src={eyeSlashIcon}
                                                                        draggable="false"
                                                                        alt="Show password"
                                                                        width="20"
                                                                    />
                                                                )}
                                                            </button>
                                                        </div>

                                                    </div>

                                                    {/* Confirm Password Field */}
                                                    <div className="mb-3">
                                                        <div className="position-relative auth-pass-inputgroup">
                                                            <Field
                                                                type={showPassword ? "text" : "password"}
                                                                name="confirmPassword"
                                                                className={`form-control pe-5 ${
                                                                    errors.confirmPassword && touched.confirmPassword ? "is-invalid" : ""
                                                                }`}
                                                                placeholder="Confirm Password"
                                                                style={{paddingRight: "2.5rem"}} // Ensure space for the button
                                                            />
                                                            <ErrorMessage
                                                                name="confirmPassword"
                                                                component="div"
                                                                className="text-danger fs-11 mt-1"
                                                            />
                                                            <button
                                                                type="button"
                                                                className="btn position-absolute top-50 end-0 translate-middle-y p-0 bg-transparent border-0 me-3"
                                                                onClick={togglePasswordVisibility}
                                                                aria-label={showPassword ? "Hide password" : "Show password"}
                                                                style={{right: "0.75rem"}} // Position button consistently
                                                            >
                                                                {showPassword ? (
                                                                    <img
                                                                        src={eyeIcon}
                                                                        draggable="false"
                                                                        alt="Hide password"
                                                                        width="20"
                                                                    />
                                                                ) : (
                                                                    <img
                                                                        src={eyeSlashIcon}
                                                                        draggable="false"
                                                                        alt="Show password"
                                                                        width="20"
                                                                    />
                                                                )}
                                                            </button>
                                                        </div>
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

export default NewPasswordPage;