import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../../api/api";
import "./Profile.css";

const Profile = () => {
  const navigate = useNavigate();

  const [profile, setProfile] = useState(null);

  const [editing, setEditing] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [stream, setStream] = useState("");
  const [contactNumber, setContactNumber] = useState("");

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);

  // ==============================
  // Fetch Profile
  // ==============================

  const fetchProfile = async () => {
    try {
      const response = await API.get("/users/profile");

      console.log("Profile:", response.data);

      setProfile(response.data);

      setName(response.data.name);
      setEmail(response.data.email);
      setStream(response.data.stream);
      setContactNumber(response.data.contactNumber);
    } catch (error) {
      console.error("Error fetching profile:", error);

      if (error.response?.status === 401) {
        localStorage.removeItem("token");

        window.dispatchEvent(new Event("authChange"));

        navigate("/login");
      }
    } finally {
      setLoading(false);
    }
  };

  // ==============================
  // Load Profile
  // ==============================

  useEffect(() => {
    fetchProfile();
  }, []);

  // ==============================
  // Edit Profile
  // ==============================

  const handleEdit = () => {
    setEditing(true);
  };

  // ==============================
  // Cancel Edit
  // ==============================

  const handleCancel = () => {
    setName(profile.name);
    setEmail(profile.email);
    setStream(profile.stream);
    setContactNumber(profile.contactNumber);

    setEditing(false);
  };

  // ==============================
  // Update Profile
  // ==============================

  const handleUpdate = async (e) => {
    e.preventDefault();

    // Check contact number

    if (!/^[0-9]{10}$/.test(contactNumber)) {
      alert("Contact number must be exactly 10 digits");

      return;
    }

    try {
      setSaving(true);

      const response = await API.put("/users/profile", {
        name,
        email,
        stream,
        contactNumber,
      });

      console.log("Profile Updated:", response.data);

      // Update profile state

      setProfile(response.data.user);

      setName(response.data.user.name);
      setEmail(response.data.user.email);
      setStream(response.data.user.stream);
      setContactNumber(response.data.user.contactNumber);

      setEditing(false);

      // Tell Navbar that profile changed

      window.dispatchEvent(new Event("authChange"));

      alert("Profile updated successfully!");
    } catch (error) {
      console.error("Error updating profile:", error);

      alert(error.response?.data?.message || "Failed to update profile");
    } finally {
      setSaving(false);
    }
  };

  // ==============================
  // Delete Profile
  // ==============================

  const handleDeleteProfile = async () => {
    const confirmed = window.confirm(
      "Are you sure you want to delete your PlaceX account? This action cannot be undone.",
    );

    if (!confirmed) {
      return;
    }

    try {
      setDeleting(true);

      const response = await API.delete("/users/profile");

      console.log("Profile Deleted:", response.data);

      // Remove login token

      localStorage.removeItem("token");

      // Tell Navbar authentication changed

      window.dispatchEvent(new Event("authChange"));

      alert("Your account has been deleted successfully.");

      // Redirect to login

      navigate("/login");
    } catch (error) {
      console.error("Error deleting profile:", error);

      alert(error.response?.data?.message || "Failed to delete profile");
    } finally {
      setDeleting(false);
    }
  };

  // ==============================
  // Loading
  // ==============================

  if (loading) {
    return (
      <div className="profile-page">
        <h2>Loading Profile...</h2>
      </div>
    );
  }

  // ==============================
  // Profile Not Found
  // ==============================

  if (!profile) {
    return (
      <div className="profile-page">
        <h2>Unable to load profile</h2>
      </div>
    );
  }

  // ==============================
  // UI
  // ==============================

  return (
    <div className="profile-page">
      <div className="profile-card">
        <h1>My Profile</h1>

        {!editing ? (
          <>
            <div className="profile-info">
              <div className="profile-item">
                <strong>Name</strong>

                <span>{profile.name}</span>
              </div>

              <div className="profile-item">
                <strong>Email</strong>

                <span>{profile.email}</span>
              </div>

              <div className="profile-item">
                <strong>Stream</strong>

                <span>{profile.stream}</span>
              </div>

              <div className="profile-item">
                <strong>Contact Number</strong>

                <span>{profile.contactNumber}</span>
              </div>
            </div>

            <button className="edit-profile-btn" onClick={handleEdit}>
              Edit Profile
            </button>

            <div className="danger-zone">
              <p>
                Deleting your account is permanent. Your profile and
                applications will be deleted.
              </p>

              <button
                className="delete-profile-btn"
                onClick={handleDeleteProfile}
                disabled={deleting}
              >
                {deleting ? "Deleting..." : "Delete Account"}
              </button>
            </div>
          </>
        ) : (
          <form className="profile-form" onSubmit={handleUpdate}>
            <label>Name</label>

            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />

            <label>Email</label>

            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <label>Stream</label>

            <select
              value={stream}
              onChange={(e) => setStream(e.target.value)}
              required
            >
              <option value="">Select stream</option>
              <option value="BCA">BCA</option>
              <option value="B.Sc.IT">B.Sc.IT</option>
              <option value="B.Tech">B.Tech</option>
              <option value="BBA">BBA</option>
            </select>

            <label>Contact Number</label>

            <input
              type="tel"
              value={contactNumber}
              onChange={(e) => {
                const value = e.target.value;

                if (/^\d{0,10}$/.test(value)) {
                  setContactNumber(value);
                }
              }}
              maxLength="10"
              required
            />

            <div className="profile-actions">
              <button
                type="submit"
                className="save-profile-btn"
                disabled={saving}
              >
                {saving ? "Saving..." : "Save Changes"}
              </button>

              <button
                type="button"
                className="cancel-profile-btn"
                onClick={handleCancel}
              >
                Cancel
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default Profile;
