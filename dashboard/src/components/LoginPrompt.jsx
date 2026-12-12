import { FRONTEND_URL } from "../config";

// Reusable prompt shown when an unauthenticated user accesses trading or portfolio views
function LoginPrompt({
  title = "Login to start trading",
  message = "Sign in or create an account to place orders and view your portfolio.",
  isModal = false,
  onClose,
}) {
  const content = (
    <div className={isModal ? "login-prompt-card modal-card" : "login-prompt-card"}>
      <h3>{title}</h3>
      <p>{message}</p>
      <div className="login-prompt-actions">
        <a href={`${FRONTEND_URL}/login`} className="btn btn-blue">
          Login
        </a>
        <a
          href={`${FRONTEND_URL}/signup`}
          className="btn login-prompt-btn-secondary"
        >
          Sign up
        </a>
        {isModal && (
          <button
            type="button"
            className="login-prompt-close-btn"
            onClick={onClose}
          >
            Cancel
          </button>
        )}
      </div>
    </div>
  );

  if (isModal) {
    return (
      <div className="login-prompt-overlay" onClick={onClose}>
        <div onClick={(e) => e.stopPropagation()}>{content}</div>
      </div>
    );
  }

  return content;
}

export default LoginPrompt;
