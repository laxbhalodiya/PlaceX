import { useState } from "react";
import { useNavigate } from "react-router-dom";

import API from "../../api/api";

import "./Register.css";

const Register = () => {

    const navigate = useNavigate();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [stream, setStream] = useState("");
    const [contactNumber, setContactNumber] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const handleRegister = async (e) => {

        e.preventDefault();

        // Check password confirmation
        if (password !== confirmPassword) {
            alert("Passwords do not match");
            return;
        }

        // Check contact number
        if (!/^[0-9]{10}$/.test(contactNumber)) {
            alert("Contact number must be exactly 10 digits");
            return;
        }

        try {

            const response = await API.post("/users/register", {
                name,
                email,
                stream,
                contactNumber,
                password
            });

            console.log("Registration:", response.data);

            alert("Registration successful! Please login.");

            navigate("/login");

        } catch (error) {

            console.error("Registration error:", error);

            alert(
                error.response?.data?.message ||
                "Registration failed"
            );

        }

    };

    return (

        <div className="register-page">

            <div className="register-card">

                <h1>Register</h1>

                <form
                    onSubmit={handleRegister}
                    className="register-form"
                >

                    <label>Name</label>

                    <input
                        type="text"
                        placeholder="Enter your name"
                        value={name}
                        onChange={(e) =>
                            setName(e.target.value)
                        }
                        required
                    />


                    <label>Email</label>

                    <input
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) =>
                            setEmail(e.target.value)
                        }
                        required
                    />


                    <label>Stream</label>

                    <select
                        value={stream}
                        onChange={(e) =>
                            setStream(e.target.value)
                        }
                        required
                    >
                        <option value="">Select your stream</option>
                        <option value="BCA">BCA</option>
                        <option value="B.Sc.IT">B.Sc.IT</option>
                        <option value="B.Tech">B.Tech</option>
                        <option value="BBA">BBA</option>
                    </select>


                    <label>Contact Number</label>

                    <input
                        type="tel"
                        placeholder="Enter 10 digit contact number"
                        value={contactNumber}
                        onChange={(e) => {

                            const value = e.target.value;

                            if (/^\d{0,10}$/.test(value)) {
                                setContactNumber(value);
                            }

                        }}
                        maxLength="10"
                        required
                    />


                    <label>Password</label>

                    <input
                        type="password"
                        placeholder="Enter your password"
                        value={password}
                        onChange={(e) =>
                            setPassword(e.target.value)
                        }
                        required
                    />


                    <label>Confirm Password</label>

                    <input
                        type="password"
                        placeholder="Confirm your password"
                        value={confirmPassword}
                        onChange={(e) =>
                            setConfirmPassword(e.target.value)
                        }
                        required
                    />


                    <button type="submit">
                        Register
                    </button>

                </form>

            </div>

        </div>

    );

};

export default Register;