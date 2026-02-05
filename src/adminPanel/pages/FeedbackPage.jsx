import React from 'react';
import {useFormik} from 'formik';
import * as Yup from 'yup';
import {toast, ToastContainer} from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import logoImg from "../assets/images/logoSquare.png";

const FeedbackPage = () => {
    // Form validation schema using Yup
    const validationSchema = Yup.object({
        name: Yup.string()
            .min(2, "Name must be at least 2 characters")
            .max(50, "Name cannot exceed 50 characters")
            .required("Name is required"),
        email: Yup.string()
            .email("Invalid email address")
            .required("Email is required"),
        feedback: Yup.string()
            .min(10, "Feedback must be at least 10 characters")
            .required("Feedback is required"),
        rating: Yup.string().required("Please select a rating"),
    });

    // Formik setup
    const formik = useFormik({
        initialValues: {
            name: "",
            email: "",
            feedback: "",
            rating: "",
        },
        validationSchema,
        onSubmit: (values, {setSubmitting, resetForm}) => {
            try {
                setSubmitting(true);
                console.log("Form Submitted:", values);
                toast.success("Password changed successfully!");
                resetForm();
            } catch (error) {
                toast.error("Something went wrong. Please try again.");
            } finally {
                setSubmitting(false);
            }
        },
    });

    return (
        <div className="main-content">
            <div className="page-content d-flex justify-content-center align-items-center min-vh-100 bg-light">
                <div className="container-fluid">
                    <div className="row">
                        <div className="col">
                            <div className="h-100">
                                <div className="row">
                                    <div className="col-xl-6 col-md-8 mx-auto">
                                        {/*card */}
                                        <div className="card w-550 mx-auto rounded-16">
                                            <div className="card-body p-32 p_sm-16">
                                                <div className="text-center">
                                                    <img src={logoImg} alt="logo" draggable="false"/>
                                                </div>
                                                <div className="mt-4">
                                                    <h4 className="fs-24 fw-bold mb-4">Feedback Form</h4>
                                                </div>
                                                <form onSubmit={formik.handleSubmit} className="feedback-form">
                                                    <div className="row g-3">
                                                        <div className="col-xl-12">
                                                            <input
                                                                type="text"
                                                                className={`form-control custom-input ${
                                                                    formik.touched.name && formik.errors.name ? "is-invalid" : ""
                                                                }`}
                                                                id="name"
                                                                name="name"
                                                                placeholder="Name"
                                                                value={formik.values.name}
                                                                onChange={formik.handleChange}
                                                                onBlur={formik.handleBlur}
                                                            />
                                                            {formik.touched.name && formik.errors.name && (
                                                                <div
                                                                    className="invalid-feedback">{formik.errors.name}</div>
                                                            )}
                                                        </div>
                                                        <div className="col-xl-12">
                                                            <input
                                                                type="email"
                                                                className={`form-control custom-input ${
                                                                    formik.touched.email && formik.errors.email ? "is-invalid" : ""
                                                                }`}
                                                                id="email"
                                                                name="email"
                                                                placeholder="Email"
                                                                value={formik.values.email}
                                                                onChange={formik.handleChange}
                                                                onBlur={formik.handleBlur}
                                                            />
                                                            {formik.touched.email && formik.errors.email && (
                                                                <div
                                                                    className="invalid-feedback">{formik.errors.email}</div>
                                                            )}
                                                        </div>
                                                        <div className="col-xl-12">
                                                            <textarea
                                                                className={`form-control ${
                                                                    formik.touched.feedback && formik.errors.feedback
                                                                        ? "is-invalid"
                                                                        : ""
                                                                }`}
                                                                id="feedback"
                                                                name="feedback"
                                                                rows="4"
                                                                placeholder="Feedback"
                                                                value={formik.values.feedback}
                                                                onChange={formik.handleChange}
                                                                onBlur={formik.handleBlur}
                                                            ></textarea>
                                                            {formik.touched.feedback && formik.errors.feedback && (
                                                                <div
                                                                    className="invalid-feedback">{formik.errors.feedback}</div>
                                                            )}
                                                        </div>
                                                        <div className="col-xl-12">
                                                            <div className="rating-wrapper">
                                                                <label className="form-label">Rating</label>
                                                                <div className="rating-stars">
                                                                    {[5, 4, 3, 2, 1].map((star) => (
                                                                        <React.Fragment key={star}>
                                                                            <input
                                                                                type="radio"
                                                                                id={`star${star}`}
                                                                                name="rating"
                                                                                value={star}
                                                                                checked={formik.values.rating === `${star}`}
                                                                                onChange={formik.handleChange}
                                                                            />
                                                                            <label htmlFor={`star${star}`}>
                                                                                <i className="bx bx-star"></i>
                                                                            </label>
                                                                        </React.Fragment>
                                                                    ))}
                                                                </div>
                                                            </div>
                                                            {formik.touched.rating && formik.errors.rating && (
                                                                <div
                                                                    className="invalid-feedback">{formik.errors.rating}</div>
                                                            )}
                                                        </div>
                                                        <div className="col-xl-12 d-grid gap-2">
                                                            <button
                                                                type="submit"
                                                                className="btn btn-primary btn-animation waves-effect waves-light fs-16 fw-bold"
                                                            >
                                                                Submit
                                                            </button>
                                                        </div>
                                                    </div>
                                                </form>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <ToastContainer/>
        </div>
    );
};

export default FeedbackPage;
