import React from "react";
import {Formik, Form, Field, ErrorMessage} from "formik";
import * as Yup from "yup";
import {toast, ToastContainer} from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import twitterIcon from "../../assets/images/icons/twitter.svg";
import linkedinIcon from "../../assets/images/icons/linkedin.svg";
import redditIcon from "../../assets/images/icons/reddit.svg";
import youtubeIcon from "../../assets/images/icons/youtube.svg";
import mediumIcon from "../../assets/images/icons/medium.svg";
import "./contactArea.css"

const validationSchema = Yup.object({
    name: Yup.string()
        .required("Name is required")
        .min(2, "Name must be at least 2 characters"),
    email: Yup.string()
        .required("Email is required")
        .email("Invalid email format"),
    message: Yup.string()
        .required("Message is required")
        .min(10, "Message must be at least 10 characters"),
});

const initialValues = {
    name: "",
    email: "",
    message: "",
};

const ContactForm = () => {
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


    return (
        <Formik
            initialValues={initialValues}
            validationSchema={validationSchema}
            onSubmit={handleSubmit}
        >
            {({isValid, dirty, errors, touched, isSubmitting}) => (
                <Form>
                    <div className="form-group">
                        <label htmlFor="name">Name</label>
                        <Field
                            type="text"
                            name="name"
                            className={`form-control ${
                                errors.name && touched.name ? "is-invalid" : ""
                            }`}
                            placeholder="Name"
                            aria-invalid={!!errors.name}
                            aria-describedby="name-error"
                        />
                        <ErrorMessage
                            name="name"
                            component="div"
                            className="text-danger"
                            id="name-error"
                            aria-live="polite"
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="email">Email</label>
                        <Field
                            type="email"
                            name="email"
                            className={`form-control ${
                                errors.email && touched.email ? "is-invalid" : ""
                            }`}
                            placeholder="Email"
                            aria-invalid={!!errors.email}
                            aria-describedby="email-error"
                        />
                        <ErrorMessage
                            name="email"
                            component="div"
                            className="text-danger"
                            id="email-error"
                            aria-live="polite"
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="message">Message</label>
                        <Field
                            as="textarea"
                            name="message"
                            className={`form-control ${
                                errors.message && touched.message ? "is-invalid" : ""
                            }`}
                            rows="4"
                            placeholder="Message"
                            aria-invalid={!!errors.message}
                            aria-describedby="message-error"
                        />
                        <ErrorMessage
                            name="message"
                            component="div"
                            className="text-danger"
                            id="message-error"
                            aria-live="polite"
                        />
                    </div>
                    <div className="d-grid gap-2">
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
    );
};

const ContactArea = () => {
    return (
        <div className="contact-area bg-color-white pt--100 pb--100 pt_sm--50 pb_sm--50">
            <ToastContainer/>
            <div className="container">
                <div className="row">
                    <div className="col-lg-6 col-md-6">
                        <div className="contact-info mt--55 mt_sm--0">
                            <h2>Let’s Get in Touch</h2>
                            <p>
                                Lorem ipsum dolor sit amet consectetur. Vel praesent cursus nulla
                                nullam quis placerat sem justo diam.
                            </p>
                            <div className="contact-details">
                                <p>Email:</p>
                                <a href="mailto:contact@thetechaxe.com">contact@thetechaxe.com</a>
                            </div>
                            <div className="social-links">
                                <p>Follow us:</p>
                                <ul>
                                    <li>
                                        <a href="#" target="_blank" rel="noopener noreferrer">
                                            <img src={twitterIcon} alt="twitter" draggable="false"/>
                                        </a>
                                    </li>
                                    <li>
                                        <a href="#" target="_blank" rel="noopener noreferrer">
                                            <img src={linkedinIcon} alt="linkedin" draggable="false"/>
                                        </a>
                                    </li>
                                    <li>
                                        <a href="#" target="_blank" rel="noopener noreferrer">
                                            <img src={redditIcon} alt="reddit" draggable="false"/>
                                        </a>
                                    </li>
                                    <li>
                                        <a href="#" target="_blank" rel="noopener noreferrer">
                                            <img src={youtubeIcon} alt="youtube" draggable="false"/>
                                        </a>
                                    </li>
                                    <li>
                                        <a href="#" target="_blank" rel="noopener noreferrer">
                                            <img src={mediumIcon} alt="medium" draggable="false"/>
                                        </a>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-6 col-md-6 ms-auto">
                        <div className="contact-form">
                            <ContactForm/>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ContactArea;
