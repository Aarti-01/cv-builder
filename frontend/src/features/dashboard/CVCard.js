import { FiEdit2, FiEye, FiTrash2 } from "react-icons/fi";

export default function CVCard({
  cv,
  onEdit,
  onPreview,
  onDelete
}) {
  return (
    <div className="col-md-4 mb-4">
      <div className="card cv-card h-100 shadow-sm">
        <div className="card-body d-flex flex-column">

          <h5 className="fw-semibold mb-1">
            {cv?.basicDetails?.title || ""}
          </h5>

          <p className="text-muted small mb-3">
            Last updated:{" "}
            {cv.updatedAt
              ? new Date(cv.updatedAt).toLocaleDateString()
              : "Recently"}
          </p>

          <div className="mt-auto d-flex gap-2 flex-wrap">
            <button
              className="btn btn-outline-primary btn-sm flex-fill"
              onClick={onEdit}
            >
              <FiEdit2 /> Edit
            </button>

            <button
              className="btn btn-primary btn-sm flex-fill"
              onClick={onPreview}
            >
              <FiEye /> View
            </button>

            <button
              className="btn btn-outline-danger btn-sm flex-fill"
              onClick={onDelete}
            >
              <FiTrash2 /> Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
