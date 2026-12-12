import { Link } from "react-router-dom";
import "./Auth.css";

// Shared centered layout for Login and Signup pages
function AuthLayout({ activeTab, title, subtitle, children }) {
  return (
    <section className="auth-section">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12 col-sm-10 col-md-7 col-lg-5">
            <div className="auth-card">
              <div className="auth-tabs" role="tablist" aria-label="Authentication mode">
                <Link
                  to="/login"
                  className={`auth-tab ${activeTab === "login" ? "active" : ""}`}
                >
                  Login
                </Link>
                <Link
                  to="/signup"
                  className={`auth-tab ${activeTab === "signup" ? "active" : ""}`}
                >
                  Sign up
                </Link>
              </div>

              <h2 className="auth-card-title">{title}</h2>
              <p className="auth-card-subtitle">{subtitle}</p>
              {children}
            </div>

            {/* Three simple trust points below the form */}
            <div className="auth-highlights">
              <span>
                <i className="fa-solid fa-lock"></i> Encrypted passwords
              </span>
              <span>
                <i className="fa-solid fa-cookie-bite"></i> Secure cookie session
              </span>
              <span>
                <i className="fa-solid fa-shield-halved"></i> JWT protected access
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AuthLayout;
