import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../../api/api";
import "./ForgotPassword.css";

const ForgotPassword = () => {

    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {

        e.preventDefault();

        setMessage("");
        setError("");

        try {

            setLoading(true);

            const response = await API.post(
                "/users/forgot-password",
                {
                    email
                }
            );

            setMessage(response.data.message);

            setEmail("");

        } catch (error) {

            setError(
                error.response?.data?.message ||
                "Failed to send reset email"
            );

        } finally {

            setLoading(false);

        }

    };

    return (
        <div className="forgot-password-page">

            <div className="forgot-password-card">

                <h1>Forgot Password?</h1>

                <p>
                    Enter your registered email address and
                    we will send you a password reset link.
                </p>

                <form onSubmit={handleSubmit}>

                    <label>Email</label>

                    <input
                        type="email"
                        placeholder="Enter your registered email"
                        value={email}
                        onChange={(e) =>
                            setEmail(e.target.value)
                        }
                        required
                    />

                    {error && (
                        <p className="forgot-error">
                            {error}
                        </p>
                    )}

                    {message && (
                        <p className="forgot-success">
                            {message}
                        </p>
                    )}

                    <button
                        type="submit"
                        disabled={loading}
                    >
                        {loading
                            ? "Sending..."
                            : "Send Reset Link"}
                    </button>

                </form>

                <button
                    className="back-login-btn"
                    onClick={() => navigate("/login")}
                >
                    Back to Login
                </button>

            </div>

        </div>
    );
};

export default ForgotPassword;