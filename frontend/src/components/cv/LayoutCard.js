
export default function LayoutCard({ title, preview, layoutId, onSelect }) {
  return (
    <div className="layout-card">
      <div
        className="layout-preview"
        style={{ backgroundImage: `url(${preview})` }}
      />

      <div className="layout-footer">
        <h6 className="fw-semibold mb-2">{title}</h6>

        <button
          className="btn btn-primary w-100"
          onClick={() => onSelect(layoutId)}
        >
          Use this layout
        </button>
      </div>
    </div>
  );
}
