import "./Auth.css";

// Shared centered layout used by both Signup and Login pages
function AuthLayout({ title, subtitle, children }) {
  return (
    <section className="auth-section">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12 col-sm-10 col-md-8 col-lg-5">
            <div className="auth-card">
              <h2 className="auth-card-title text-center">{title}</h2>
              <p className="auth-card-subtitle text-center">{subtitle}</p>
              {children}
            </div>

            {/* Platform highlights displayed below the centered form */}
            <div className="auth-highlights">
              <span>
                <i className="fa-solid fa-check-circle"></i> ₹0 equity delivery
              </span>
              <span>
                <i className="fa-solid fa-bolt"></i> Flat ₹20 intraday &amp; F&amp;O
              </span>
              <span>
                <i className="fa-solid fa-shield-halved"></i> Secure JWT session
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AuthLayout;
