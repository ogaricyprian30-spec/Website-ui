import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router";

function NotFound() {
  const navigate = useNavigate();
  const [countdown, setCountdown] = useState(null);
  const [showCountdown, setShowCountdown] = useState(false);

  useEffect(() => {
    // Log 404 error
    console.error("404 Error: Page not found at", window.location.pathname);

    // Track 404 in analytics (replace with your analytics service)
    if (window.gtag) {
      window.gtag("event", "page_not_found", {
        page_path: window.location.pathname,
      });
    }

    // Optional: Start countdown timer
    let timer;
    if (showCountdown && countdown > 0) {
      timer = setTimeout(() => {
        setCountdown(countdown - 1);
      }, 1000);
    } else if (showCountdown && countdown === 0) {
      navigate("/");
    }

    return () => clearTimeout(timer);
  }, [countdown, showCountdown, navigate]);

  const handleStartCountdown = () => {
    setShowCountdown(true);
    setCountdown(5);
  };

  const handleCancelCountdown = () => {
    setShowCountdown(false);
    setCountdown(null);
  };

  return (
    <main className="page not-found-page">
      <div className="not-found-box text-center">
        <h1 className="not-found-num">404</h1>
        <h2>Page Not Found</h2>
        <p>Oops! The page you're looking for doesn't exist or was moved.</p>

        {showCountdown && countdown !== null && (
          <div
            style={{
              padding: "1rem",
              margin: "1rem 0",
              backgroundColor: "#f0f0f0",
              borderRadius: "8px",
              fontSize: "0.95rem",
            }}
          >
            <p>
              Redirecting to home in <strong>{countdown}</strong> seconds...
            </p>
            <button
              onClick={handleCancelCountdown}
              style={{
                padding: "0.5rem 1rem",
                backgroundColor: "#ff6b6b",
                color: "white",
                border: "none",
                borderRadius: "4px",
                cursor: "pointer",
              }}
            >
              Cancel
            </button>
          </div>
        )}

        <div
          className="notfound-buttons"
          style={{
            display: "flex",
            gap: "1rem",
            justifyContent: "center",
            margin: "2rem 0",
          }}
        >
          <Link to="/" className="btn btn-primary">
            Go to Home
          </Link>
          <Link to="/products" className="btn btn-secondary">
            Browse Products
          </Link>
          {!showCountdown && (
            <button
              onClick={handleStartCountdown}
              style={{
                padding: "0.75rem 1.5rem",
                backgroundColor: "#667eea",
                color: "white",
                border: "none",
                borderRadius: "4px",
                cursor: "pointer",
                fontWeight: "500",
              }}
            >
              Auto Redirect in 5s
            </button>
          )}
        </div>

        <div
          className="notfound-links"
          style={{
            display: "flex",
            gap: "1rem",
            justifyContent: "center",
            opacity: 0.8,
          }}
        >
          <span>Or try:</span>
          <Link to="/cart">Cart</Link>
          <Link to="/login">Login</Link>
          <Link to="/contact">Contact</Link>
        </div>
      </div>
    </main>
  );
}

export default NotFound;
