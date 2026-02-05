import React, {useState} from "react";
import {Formik, Form, Field, ErrorMessage} from "formik";
import * as Yup from "yup";
import "react-toastify/dist/ReactToastify.css";
import {ToastContainer, toast} from "react-toastify";
import "../App.css"
import {Link} from "react-router-dom";
import eyeIcon from "../assets/images/icons/eye.svg"
import eyeSlashIcon from "../assets/images/icons/eyeSlash.svg"
import logoImg from "../assets/images/logo/logoSquare.png";
import googleLogo from "../assets/images/logo/google.svg";
import appleLogo from "../assets/images/logo/apple.svg";

// Validation schema using Yup
const validationSchema = Yup.object().shape({
    email: Yup.string()
        .email("Invalid email address")
        .required("Email is required"),
    password: Yup.string()
        .min(6, "Password must be at least 6 characters")
        .matches(/[A-Z]/, "Password must contain at least one uppercase letter")
        .matches(/\d.*\d/, "Password must contain at least two numbers")
        .required("Password is required"),
    confirmPassword: Yup.string()
        .oneOf([Yup.ref("password")], "Passwords must match")
        .required("Confirm Password is required"),
    terms: Yup.bool().oneOf([true], "You must agree to the terms and conditions"),
});

const SignUpPage = () => {
    const initialValues = {
        email: "",
        password: "",
        confirmPassword: "",
        terms: false,
    };

    const handleSubmit = async (values, {setSubmitting, resetForm}) => {
        try {
            setSubmitting(true);
            console.log("Form Submitted:", values);
            // Simulate a network request (replace with real API call)
            await new Promise((resolve) => setTimeout(resolve, 2000));
            toast.success("Your message has been sent successfully!");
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
                                        <h5 className="text-dark fs-3 fw-bold">Create an account</h5>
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


                                                    {/* Terms and Conditions */}
                                                    <div className="form-check">
                                                        <Field
                                                            type="checkbox"
                                                            name="terms"
                                                            className="form-check-input"
                                                            id="terms"
                                                        />
                                                        <label
                                                            className="form-check-label text-primary-custom text-muted fw-medium"
                                                            htmlFor="terms"
                                                        >
                                                            I agree with all{" "}
                                                            <Link
                                                                className="text-primary-custom fw-bold"
                                                                to="/terms"
                                                                target="_blank"
                                                                rel="noopener noreferrer"
                                                            >
                                                                terms and conditions
                                                            </Link>

                                                        </label>
                                                        <ErrorMessage
                                                            name="terms"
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


                                                    {/* Social Login */}
                                                    <div className="mt-4 text-center">
                                                        <div className="signin-other-title text-center my-4">
                                                            <span className="line"></span>
                                                            <span className="or-text mx-2">Or</span>
                                                            <span className="line"></span>
                                                        </div>

                                                        {/* Google Button */}
                                                        <button type="button"
                                                                className="btn btn-google w-100 mb-3 d-flex align-items-center justify-content-center">
                                                            <img
                                                                src={googleLogo}
                                                                height="22"
                                                                alt="Google Logo"
                                                                className="me-2"
                                                                draggable="false"
                                                            />
                                                            <span className="fw-bold">Login with Google</span>
                                                        </button>
                                                        {/* Apple Button */}
                                                        <button type="button"
                                                                className="btn btn-apple w-100 d-flex align-items-center justify-content-center">
                                                            <img
                                                                src={appleLogo}
                                                                height="22"
                                                                alt="Apple Logo"
                                                                className="me-2"
                                                                draggable="false"
                                                            />
                                                            <span className="fw-bold">Login with Apple</span>
                                                        </button>
                                                    </div>


                                                    {/* Already have an account */}
                                                    <div className="mt-2 text-center">
                                                        <p className="text-primary-custom text-muted fw-bold mb-0">
                                                            Already have an account?{" "}
                                                            <Link
                                                                to="/sign-in"
                                                                className="text-primary-custom"
                                                            >
                                                                Login
                                                            </Link>
                                                        </p>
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

export default SignUpPage;