import React from "react";
import {useFormik} from "formik";
import * as Yup from "yup";
import {ToastContainer, toast} from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const ContactForm = ({onSubmit, formik}) => (
    <form onSubmit={onSubmit}>
        <div className="row g-3">
            <div className="col-xl-12">
                <input
                    type="text"
                    className={`form-control custom-input ${
                        formik.touched.name && formik.errors.name ? "is-invalid" : ""
                    }`}
                    id="name"
                    name="name"
                    placeholder="Your Name"
                    value={formik.values.name}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                />
                {formik.touched.name && formik.errors.name && (
                    <div className="invalid-feedback">{formik.errors.name}</div>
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
                    placeholder="Your Email"
                    value={formik.values.email}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                />
                {formik.touched.email && formik.errors.email && (
                    <div className="invalid-feedback">{formik.errors.email}</div>
                )}
            </div>
            <div className="col-xl-12">
                <input
                    type="text"
                    className={`form-control custom-input ${
                        formik.touched.subject && formik.errors.subject ? "is-invalid" : ""
                    }`}
                    id="subject"
                    name="subject"
                    placeholder="Subject"
                    value={formik.values.subject}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                />
                {formik.touched.subject && formik.errors.subject && (
                    <div className="invalid-feedback">{formik.errors.subject}</div>
                )}
            </div>
            <div className="col-xl-12">
                <textarea
                    className={`form-control ${
                        formik.touched.feedback && formik.errors.feedback ? "is-invalid" : ""
                    }`}
                    id="feedback"
                    name="feedback"
                    rows="4"
                    placeholder="Your Message"
                    value={formik.values.feedback}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                ></textarea>
                {formik.touched.feedback && formik.errors.feedback && (
                    <div className="invalid-feedback">{formik.errors.feedback}</div>
                )}
            </div>
            <div className="col-xl-12">
                <button
                    type="submit"
                    className="btn btn-primary btn-animation waves-effect waves-light fw-semibold"
                >
                    Send Message
                </button>
            </div>
        </div>
    </form>
);

const ContactInfoCard = () => (
    <div className="card card-height-100 rounded-16">
        <div className="card-body p-32 p_sm-16">
            <div className="text-center">
                <div className="row g-3">
                    {/* Address Section */}
                    <div className="col-xl-12">
                        <div className="mb-2">
                            <i className="bx bx-map text-primary fs-48"></i>
                        </div>
                        <p className="fs-18 fw-semibold mb-0">
                            234 Elm Street, Springfield, IL 62704, USA
                        </p>
                    </div>
                    <div className="col-xl-12">
                        <div className="border-top my-3"></div>
                    </div>
                    {/* Email Section */}
                    <div className="col-xl-12">
                        <div className="mb-2">
                            <i className="bx bx-envelope text-primary fs-48"></i>
                        </div>
                        <p className="fs-18 fw-semibold mb-0">support@techaxe.com</p>
                        <p className="fs-18 fw-semibold mb-0">customerservice@techaxe.com</p>
                    </div>
                    <div className="col-xl-12">
                        <div className="border-top my-3"></div>
                    </div>
                    {/* Phone Section */}
                    <div className="col-xl-12">
                        <div className="mb-2">
                            <i className="bx bx-phone text-primary fs-48"></i>
                        </div>
                        <p className="fs-18 fw-semibold mb-0">(040) 555-0114</p>
                        <p className="fs-18 fw-semibold mb-0">(040) 333-0487</p>
                    </div>
                </div>
            </div>
        </div>
    </div>
);

const ContactPage = () => {
    // Form validation schema using Yup
    const validationSchema = Yup.object({
        name: Yup.string()
            .min(2, "Name must be at least 2 characters")
            .max(50, "Name cannot exceed 50 characters")
            .required("Name is required"),
        email: Yup.string()
            .email("Invalid email address")
            .required("Email is required"),
        subject: Yup.string()
            .min(5, "Subject must be at least 5 characters")
            .required("Subject is required"),
        feedback: Yup.string()
            .min(10, "Feedback must be at least 10 characters")
            .required("Feedback is required"),
    });

    // Formik setup
    const formik = useFormik({
        initialValues: {
            name: "",
            email: "",
            subject: "",
            feedback: "",
        },
        validationSchema,
        onSubmit: (values, {resetForm}) => {
            toast.success("Message sent successfully!");
            console.log("Form data submitted:", values);
            resetForm();
        },
    });

    return (
        <div className="main-content">
            <div className="page-content bg-light min-vh-100">
                <div className="container-fluid">
                    <div className="row">
                        <div className="col">
                            <div className="h-100">
                                <div className="row">
                                    <div className="col-xl-4 col-lg-5">
                                        <ContactInfoCard/>
                                    </div>
                                    <div className="col-xl-8 col-lg-7">
                                        <div className="card card-height-100 rounded-16">
                                            <div className="card-body p-32 p_sm-16">
                                                <h4 className="fs-24 fw-bold mb-2">Say Hello!</h4>
                                                <p className="text-muted fs-16">
                                                    Do you fancy saying hi to me, or want to get started with your
                                                    project and need my help? Feel free to contact me.
                                                </p>
                                                <ContactForm onSubmit={formik.handleSubmit} formik={formik}/>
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

export default ContactPage;
