import { Link, useLocation, useNavigate } from "react-router-dom";
import { FaUserCircle } from "react-icons/fa";
import { FiDownload, FiShare2 } from "react-icons/fi";
import { useState } from "react";
import { Modal, Button } from "react-bootstrap";
import axios from "../../api/axiosInstance";

export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();

  const [showMenu, setShowMenu] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [pendingAction, setPendingAction] = useState(null); 

  const isEditorPage = location.pathname.startsWith("/editor");
  const cvId = location.pathname.split("/").pop();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login", { replace: true });
  };

  const onDownloadClick = () => {
    setPendingAction("download");
    setShowPaymentModal(true);
  };

  const onShareClick = () => {
    setPendingAction("share");
    setShowPaymentModal(true);
  };

 const startPayment = async () => {
  try {
    const res = await axios.post("/api/payment/create-session", {
      cvId,
      action: pendingAction,
    });

    localStorage.setItem("cv_action", pendingAction);

    window.location.href = res.data.url;
  } catch (err) {
    alert("Payment failed. Try again.");
  }
};

  return (
    <>
      <nav className="navbar px-4 custom-navbar">
        <Link className="navbar-brand text-white fw-semibold" to="/">
          CV Builder
        </Link>

        <div className="ms-auto d-flex align-items-center gap-4 position-relative">
          <Link className="nav-link text-white" to="/layouts">
            Templates
          </Link>

          {isEditorPage && (
            <>
              <button
                onClick={onShareClick}
                className="btn btn-link text-white p-0"
                title="Share CV"
              >
                <FiShare2 size={22} />
              </button>

              <button
                onClick={onDownloadClick}
                className="btn btn-link text-white p-0"
                title="Download PDF"
              >
                <FiDownload size={22} />
              </button>
            </>
          )}

          <button
            className="btn btn-link text-white p-0"
            onClick={() => setShowMenu(!showMenu)}
          >
            <FaUserCircle size={24} />
          </button>

          {showMenu && (
            <div className="dropdown-menu dropdown-menu-end show">
              <Link className="dropdown-item" to="/profile">
                My Profile
              </Link>
              <button
                className="dropdown-item text-danger"
                onClick={handleLogout}
              >
                Logout
              </button>
            </div>
          )}
        </div>
      </nav>

      <Modal
        show={showPaymentModal}
        onHide={() => setShowPaymentModal(false)}
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>Unlock CV Access</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <p className="mb-2">
            {pendingAction === "download"
              ? "Download your CV as a PDF"
              : "Share your CV with others"}
          </p>

          <div className="fw-semibold mb-2">One-time payment: $5</div>

          <p className="text-muted small">
            After payment, you can {pendingAction} your CV instantly.
          </p>
        </Modal.Body>

        <Modal.Footer>
          <Button
            variant="secondary"
            onClick={() => setShowPaymentModal(false)}
          >
            Cancel
          </Button>

          <Button variant="success" onClick={startPayment}>
            Pay & Continue
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}
