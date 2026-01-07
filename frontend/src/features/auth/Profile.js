import { useEffect, useState } from "react";
import axios from "axios";
import "../../styles/profile.css";


export default function Profile() {
  const [user, setUser] = useState(null);
  const [editMode, setEditMode] = useState(false);
  const [form, setForm] = useState({ username: "", contactNumber: "" });
  const [loading, setLoading] = useState(false);

  const token = localStorage.getItem("token");

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/auth/profile", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        setUser(res.data);
        setForm({
          username: res.data.username,
          contactNumber: res.data.contactNumber || "",
        });
      })
      .catch(console.error);
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSave = () => {
    setLoading(true);
    axios
      .put(
        `http://localhost:5000/api/auth/${user.id}`,
        form,
        { headers: { Authorization: `Bearer ${token}` } }
      )
      .then((res) => {
        setUser(res.data);
        setEditMode(false);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  };

  if (!user) return <p className="text-center mt-5">Loading profile...</p>;

  return (
    <div className="profile-wrapper">
      <div className="profile-card">

        <div className="profile-header">
          <div className="profile-avatar">
            {user.username.charAt(0).toUpperCase()}
          </div>

          <div>
            <div className="profile-title">{user.username}</div>
            <div className="profile-subtitle">{user.email}</div>
          </div>

          {!editMode && (
            <button
              className="btn btn-sm btn-outline-primary profile-edit-btn"
              onClick={() => setEditMode(true)}
            >
              Edit Profile
            </button>
          )}
        </div>

        <div className="profile-divider" />

        <div className="profile-field">
          <label className="profile-label">Username</label>
          {editMode ? (
            <input
              className="form-control"
              name="username"
              value={form.username}
              onChange={handleChange}
            />
          ) : (
            <div className="profile-value">{user.username}</div>
          )}
        </div>

        <div className="profile-field">
          <label className="profile-label">Email</label>
          <div className="profile-value text-muted">{user.email}</div>
        </div>

        <div className="profile-field">
          <label className="profile-label">Contact Number</label>
          {editMode ? (
            <input
              className="form-control"
              name="contactNumber"
              value={form.contactNumber}
              onChange={handleChange}
            />
          ) : (
            <div className="profile-value">
              {user.contactNumber || "N/A"}
            </div>
          )}
        </div>

        <div className="profile-field">
          <label className="profile-label">Login Provider</label>
          <div className="profile-value text-capitalize">
            {user.provider}
          </div>
        </div>

        {editMode && (
          <div className="profile-actions">
            <button
              className="btn btn-primary"
              onClick={handleSave}
              disabled={loading}
            >
              {loading ? "Saving..." : "Save Changes"}
            </button>

            <button
              className="btn btn-outline-secondary"
              onClick={() => {
                setEditMode(false);
                setForm({
                  username: user.username,
                  contactNumber: user.contactNumber || "",
                });
              }}
            >
              Cancel
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
