import { FiEdit2, FiEye, FiTrash2, FiShare2, FiDownload } from "react-icons/fi";
import axios from "../../api/axiosInstance";

export default function CVCard({
  cv,
  onEdit,
  onPreview,
  onDelete
}) {
  const id = cv._id || cv.id;

  const handleDownload = async () => {
    try {
      if (cv?.paid) {
        const res = await axios.get(`/api/cv/${id}/download`, {
          responseType: "blob",
        });

        const blob = new Blob([res.data]);
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `${cv?.basicDetails?.title || "My_CV"}.pdf`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        window.URL.revokeObjectURL(url);
      } else {
        const res = await axios.post("/api/payment/create-session", {
          cvId: id,
          action: "download",
        });

        localStorage.setItem("cv_action", "download");
        window.location.href = res.data.url;
      }
    } catch (err) {
      console.error(err);
      alert("Download failed");
    }
  };

  const handleShare = async () => {
    try {
      if (cv?.paid) {
        const res = await axios.post(`/api/cv/${id}/share`);
        const url = res.data?.url || res.data?.shareUrl;

        if (url) {
          try {
            await navigator.clipboard.writeText(url);
            alert("Share URL copied to clipboard");
          } catch (e) {
            prompt("Share URL (copy manually):", url);
          }
        } else {
          alert("CV shared successfully");
        }
      } else {
        const res = await axios.post("/api/payment/create-session", {
          cvId: id,
          action: "share",
        });

        localStorage.setItem("cv_action", "share");
        window.location.href = res.data.url;
      }
    } catch (err) {
      console.error(err);
      alert("Share failed");
    }
  };

  const LAYOUT_THUMBNAILS = {
    classic: "/images/cv3.jpg",
    modern: "/images/cv4.png",
    professional: "/images/cv1.jpg",
  };


  return (
    <div className="col-md-4 mb-4">
      <div className="card cv-card h-100 shadow-sm">
        <div className="row g-0 h-100">
          <div className="col-4">
            <div
              className="cv-thumb h-100"
              style={{ backgroundImage: `url(${LAYOUT_THUMBNAILS[cv?.layoutKey]})` }}
              aria-hidden
            />
          </div>

          <div className="col-8">
            <div className="card-body d-flex flex-column h-100">
              <div className="d-flex align-items-start justify-content-between mb-2">
                <div>
                  <h6 className="fw-semibold mb-1">{cv?.basicDetails?.title || "Untitled CV"}</h6>
                  <p className="text-muted small mb-0">{cv?.basicDetails?.summary || "No description provided"}</p>
                </div>

                <div>
                  <span className={`badge ${cv?.paid ? "bg-success" : "bg-secondary"}`}>{cv?.paid ? "Paid" : "Locked"}</span>
                </div>
              </div>

              <div className="text-muted small mb-3">Last updated: {cv.updatedAt ? new Date(cv.updatedAt).toLocaleDateString() : "Recently"}</div>

              <div className="mt-auto d-flex gap-2 flex-wrap align-items-center cv-actions">
                <button
                  className="btn btn-sm btn-primary"
                  onClick={onEdit}
                  title="Edit CV"
                >
                  <FiEdit2 /> 
                </button>

                <button
                  className="btn btn-sm btn-outline-primary"
                  onClick={onPreview}
                  title="View CV"
                >
                  <FiEye />
                </button>

                <button
                  className="btn btn-sm btn-outline-secondary"
                  onClick={handleDownload}
                  title={cv?.paid ? "Download PDF" : "Pay to Download"}
                >
                  <FiDownload />
                </button>

                <button
                  className="btn btn-sm btn-outline-success"
                  onClick={handleShare}
                  title={cv?.paid ? "Share CV" : "Pay to Share"}
                >
                  <FiShare2 />
                </button>

                <button
                  className="btn btn-sm btn-outline-danger ms-auto"
                  onClick={onDelete}
                  title="Delete CV"
                >
                  <FiTrash2 />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
