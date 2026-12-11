import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";

import AuthLayout from "../AuthLayout";

function Login() {
  const navigate = useNavigate();
  const [inputValue, setInputValue] = useState({
    email: "",
    password: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { email, password } = inputValue;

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

    if (!email.trim() || !password) {
      handleError("Please enter both email and password.");
      return;
    }

    try {
      setIsSubmitting(true);
      const { data } = await axios.post(
        "http://localhost:3002/login",
        {
          email: email.trim(),
          password,
        },
        { withCredentials: true }
      );
      const { success, message } = data;
      if (success) {
        handleSuccess(message || "Login successful!");
        setInputValue({ email: "", password: "" });
        // Redirect target will be switched to the Dashboard in the next step
        setTimeout(() => {
          navigate("/");
        }, 1000);
      } else {
        handleError(message || "Invalid email or password.");
      }
    } catch (error) {
      handleError(
        error.response?.data?.message || "Unable to login right now. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AuthLayout
      title="Log in to your account"
      subtitle="Enter your email and password to continue"
    >
      <form onSubmit={handleSubmit} noValidate>
        <div className="mb-3">
          <label htmlFor="login-email" className="form-label auth-label">
            Email address
          </label>
          <div className="input-group auth-input-group">
            <span className="input-group-text">
              <i className="fa-regular fa-envelope"></i>
            </span>
            <input
              id="login-email"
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

        <div className="mb-4">
          <label htmlFor="login-password" className="form-label auth-label">
            Password
          </label>
          <div className="input-group auth-input-group">
            <span className="input-group-text">
              <i className="fa-solid fa-lock"></i>
            </span>
            <input
              id="login-password"
              type={showPassword ? "text" : "password"}
              name="password"
              className="form-control"
              value={password}
              placeholder="Enter your password"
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
          {isSubmitting ? "Logging in..." : "Login"}
        </button>
      </form>

      <p className="auth-switch">
        Don&apos;t have an account? <Link to={"/signup"}>Sign up</Link>
      </p>

      <p className="auth-terms">
        Protected with cookie-based authentication and encrypted credentials.
      </p>
      <ToastContainer />
    </AuthLayout>
  );
}

export default Login;