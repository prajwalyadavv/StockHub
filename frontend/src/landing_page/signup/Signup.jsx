import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";

import AuthLayout from "../AuthLayout";

function Signup() {
    const navigate = useNavigate();
    const [inputValue, setInputValue] = useState({
        email: "",
        username: "",
        password: "",
    });
    const [showPassword, setShowPassword] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const { email, username, password } = inputValue;

    const handleOnChange = (e) => {
        const { name, value } = e.target;
        setInputValue((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleError = (err) =>
        toast.error(err, {
            position: "bottom-right",
        });

    const handleSuccess = (msg) =>
        toast.success(msg, {
            position: "bottom-right",
        });

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (isSubmitting) return;

        if (!email.trim() || !username.trim() || password.length < 6) {
            handleError("Please fill all fields (password must be at least 6 characters).");
            return;
        }

        try {
            setIsSubmitting(true);
            const { data } = await axios.post(
                "http://localhost:3002/signup",
                {
                    email: email.trim(),
                    username: username.trim(),
                    password,
                },
                { withCredentials: true }
            );
            const { success, message } = data;
            if (success) {
                handleSuccess(message || "Account created successfully!");
                setInputValue({ email: "", username: "", password: "" });
                // Redirect target will be switched to the Dashboard in the next step
                setTimeout(() => {
                    navigate("/");
                }, 1000);
            } else {
                handleError(message || "Signup failed. Please try again.");
            }
        } catch (error) {
            handleError(
                error.response?.data?.message || "Unable to sign up right now. Please try again."
            );
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <AuthLayout
            title="Create an account"
            subtitle="Enter your details below to sign up"
        >
            <form onSubmit={handleSubmit} noValidate>
                <div className="mb-3">
                    <label htmlFor="signup-email" className="form-label auth-label">
                        Email address
                    </label>
                    <div className="input-group auth-input-group">
                        <span className="input-group-text">
                            <i className="fa-regular fa-envelope"></i>
                        </span>
                        <input
                            id="signup-email"
                            type="email"
                            name="email"
                            className="form-control"
                            value={email}
                            placeholder="name@example.com"
                            onChange={handleOnChange}
                            required
                        />
                    </div>
                </div>

                <div className="mb-3">
                    <label htmlFor="signup-username" className="form-label auth-label">
                        Username
                    </label>
                    <div className="input-group auth-input-group">
                        <span className="input-group-text">
                            <i className="fa-regular fa-user"></i>
                        </span>
                        <input
                            id="signup-username"
                            type="text"
                            name="username"
                            className="form-control"
                            value={username}
                            placeholder="Choose a username"
                            onChange={handleOnChange}
                            required
                        />
                    </div>
                </div>

                <div className="mb-4">
                    <label htmlFor="signup-password" className="form-label auth-label">
                        Password
                    </label>
                    <div className="input-group auth-input-group">
                        <span className="input-group-text">
                            <i className="fa-solid fa-lock"></i>
                        </span>
                        <input
                            id="signup-password"
                            type={showPassword ? "text" : "password"}
                            name="password"
                            className="form-control"
                            value={password}
                            placeholder="Minimum 6 characters"
                            onChange={handleOnChange}
                            required
                        />
                        <button
                            type="button"
                            className="btn auth-toggle-btn"
                            onClick={() => setShowPassword((prev) => !prev)}
                            aria-label={showPassword ? "Hide password" : "Show password"}
                        >
                            <i
                                className={
                                    showPassword ? "fa-regular fa-eye-slash" : "fa-regular fa-eye"
                                }
                            ></i>
                        </button>
                    </div>
                </div>

                <button
                    type="submit"
                    className="btn btn-auth w-100"
                    disabled={isSubmitting}
                >
                    {isSubmitting ? "Creating account..." : "Create Account"}
                </button>
            </form>

            <p className="auth-switch">
                Already have an account? <Link to={"/login"}>Login</Link>
            </p>

            <p className="auth-terms">
                By proceeding, you agree to the platform terms and privacy policy.
            </p>
            <ToastContainer />
        </AuthLayout>
    );
}

export default Signup;