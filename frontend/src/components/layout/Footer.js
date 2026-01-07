import { useNavigate } from "react-router-dom";

export default function Footer() {
  const navigate = useNavigate();

  return (
    <footer className="bg-light border-top mt-5">
      <div className="container py-5">
        <div className="row gy-4">
          
          <div className="col-md-4">
            <h4 className="fw-bold mb-3">CV Builder</h4>
            <p className="text-muted">
              Build professional, modern resumes in minutes.  
              Choose from multiple layouts and stand out from the crowd.
            </p>
          </div>

          <div className="col-md-4">
            <h6 className="fw-semibold mb-3">Quick Links</h6>
            <ul className="list-unstyled">
              <li className="footer-link" onClick={() => navigate("/dashboard")}>
                Dashboard
              </li>
              <li className="footer-link" onClick={() => navigate("/layouts")}>
                Create CV
              </li>
              <li className="footer-link" onClick={() => navigate("/help")}>
                Help & Support
              </li>
              <li className="footer-link" onClick={() => navigate("/privacy")}>
                Privacy Policy
              </li>
            </ul>
          </div>

          <div className="col-md-4">
            <h6 className="fw-semibold mb-3">Contact Us</h6>

            <p className="text-muted mb-2">
              📧 support@cvbuilder.com
            </p>

            <p className="text-muted mb-2">
              📞 +1 234 567 890
            </p>

            <p className="text-muted mb-3">
              📍 Remote · Worldwide
            </p>

            <button
              className="btn btn-outline-primary btn-sm"
              onClick={() => navigate("/contact")}
            >
              Send Message
            </button>
          </div>
        </div>

        <hr className="my-4" />

        <div className="text-center text-muted small">
          © {new Date().getFullYear()} CV Builder. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
