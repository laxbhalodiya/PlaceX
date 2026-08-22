import { useState } from "react";
import API from "../../api/api";
import "./Contact.css";

const Contact = () => {

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        subject: "",
        message: ""
    });

    const [loading, setLoading] = useState(false);
    const [successMessage, setSuccessMessage] = useState("");
    const [errorMessage, setErrorMessage] = useState("");


    // ==============================
    // Handle Input
    // ==============================

    const handleChange = (e) => {

        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value
        }));

    };


    // ==============================
    // Submit Contact Form
    // ==============================

    const handleSubmit = async (e) => {

        e.preventDefault();

        setSuccessMessage("");
        setErrorMessage("");
        setLoading(true);


        try {

            const response = await API.post(
                "/contact",
                formData
            );


            setSuccessMessage(
                response.data.message ||
                "Your message has been sent successfully!"
            );


            // Clear form

            setFormData({
                name: "",
                email: "",
                subject: "",
                message: ""
            });


        } catch (error) {

            console.error(
                "Contact form error:",
                error
            );


            setErrorMessage(
                error.response?.data?.message ||
                "Failed to send your message. Please try again."
            );

        } finally {

            setLoading(false);

        }

    };


    return (

        <div className="contact-page">

            <div className="contact-container">


                {/* ==============================
                    Header
                ============================== */}

                <div className="contact-header">

                    <h1>Contact PlaceX</h1>

                    <p>
                        Have a question, need help, or want to
                        know more about PlaceX?
                        We would love to hear from you.
                    </p>

                </div>


                {/* ==============================
                    Contact Section
                ============================== */}

                <div className="contact-main">


                    {/* ==============================
                        Contact Information
                    ============================== */}

                    <div className="contact-info">

                        <h2>
                            Get in Touch
                        </h2>

                        <p className="contact-info-text">
                            Whether you have a question about jobs,
                            applications, or the placement process,
                            our team is here to help.
                        </p>


                        {/* Email */}

                        <div className="contact-info-item">

                            <div className="contact-icon">
                                ✉
                            </div>

                            <div>

                                <h3>Email</h3>

                                <p>
                                    Contact us using the form
                                </p>

                            </div>

                        </div>


                        {/* Phone */}

                        <div className="contact-info-item">

                            <div className="contact-icon">
                                ☎
                            </div>

                            <div>

                                <h3>Phone</h3>

                                <p>
                                    +91 98765 43210
                                </p>

                            </div>

                        </div>


                        {/* Location */}

                        <div className="contact-info-item">

                            <div className="contact-icon">
                                📍
                            </div>

                            <div>

                                <h3>Location</h3>

                                <p>
                                    Rajkot, Gujarat, India
                                </p>

                            </div>

                        </div>


                        <div className="contact-info-note">

                            <h3>Need Help?</h3>

                            <p>
                                For questions related to jobs,
                                applications, or the placement process,
                                send us a message and our team will
                                get back to you.
                            </p>

                        </div>

                    </div>


                    {/* ==============================
                        Contact Form
                    ============================== */}

                    <div className="contact-form-card">

                        <h2>
                            Send Us a Message
                        </h2>

                        <p className="form-description">
                            Fill out the form below and we will
                            get back to you as soon as possible.
                        </p>


                        <form
                            onSubmit={handleSubmit}
                            className="contact-form"
                        >


                            {/* Name */}

                            <div className="form-group">

                                <label>
                                    Your Name
                                </label>

                                <input
                                    type="text"
                                    name="name"
                                    placeholder="Enter your name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                />

                            </div>


                            {/* Email */}

                            <div className="form-group">

                                <label>
                                    Email Address
                                </label>

                                <input
                                    type="email"
                                    name="email"
                                    placeholder="Enter your email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                />

                            </div>


                            {/* Subject */}

                            <div className="form-group">

                                <label>
                                    Subject
                                </label>

                                <input
                                    type="text"
                                    name="subject"
                                    placeholder="What is your message about?"
                                    value={formData.subject}
                                    onChange={handleChange}
                                    required
                                />

                            </div>


                            {/* Message */}

                            <div className="form-group">

                                <label>
                                    Message
                                </label>

                                <textarea
                                    name="message"
                                    placeholder="Write your message here..."
                                    value={formData.message}
                                    onChange={handleChange}
                                    rows="6"
                                    maxLength="1000"
                                    required
                                />

                                <small>
                                    Maximum 1000 characters
                                </small>

                            </div>


                            {/* Success */}

                            {successMessage && (

                                <div className="contact-success">

                                    {successMessage}

                                </div>

                            )}


                            {/* Error */}

                            {errorMessage && (

                                <div className="contact-error">

                                    {errorMessage}

                                </div>

                            )}


                            {/* Submit */}

                            <button
                                type="submit"
                                className="contact-submit-btn"
                                disabled={loading}
                            >

                                {loading
                                    ? "Sending..."
                                    : "Send Message"
                                }

                            </button>

                        </form>

                    </div>

                </div>

            </div>

        </div>

    );

};

export default Contact;