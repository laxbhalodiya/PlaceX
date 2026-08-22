import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../../api/api";
import "./AdminJobs.css";

const AdminJobs = () => {
  const [jobs, setJobs] = useState([]);

  const [editingJob, setEditingJob] = useState(null);

  const [title, setTitle] = useState("");
  const [company, setCompany] = useState("");
  const [location, setLocation] = useState("");
  const [salary, setSalary] = useState("");
  const [type, setType] = useState("");

  // Fetch all jobs
  const fetchJobs = async () => {
    try {
      const response = await API.get("/jobs");

      console.log("All Jobs:", response.data);

      setJobs(response.data);
    } catch (error) {
      console.error("Error fetching jobs:", error);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  // Edit button
  const handleEdit = (job) => {
    setEditingJob(job);

    setTitle(job.title);
    setCompany(job.company);
    setLocation(job.location);
    setSalary(job.salary);
    setType(job.type);
  };

  // Cancel button
  const handleCancel = () => {
    setEditingJob(null);

    setTitle("");
    setCompany("");
    setLocation("");
    setSalary("");
    setType("");
  };

  // Update job
  const handleUpdate = async (e) => {
    e.preventDefault();

    try {
      const response = await API.put(`/jobs/${editingJob._id}`, {
        title,
        company,
        location,
        salary: Number(salary),
        type,
      });

      console.log("Updated Job:", response.data);

      alert("Job updated successfully!");

      handleCancel();

      fetchJobs();
    } catch (error) {
      console.error("Error updating job:", error);

      alert(error.response?.data?.message || "Failed to update job");
    }
  };

  // Delete job
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this job?",
    );

    if (!confirmDelete) {
      return;
    }

    try {
      await API.delete(`/jobs/${id}`);

      alert("Job deleted successfully!");

      fetchJobs();
    } catch (error) {
      console.error("Error deleting job:", error);

      alert(error.response?.data?.message || "Failed to delete job");
    }
  };

  return (
    <div className="admin-jobs-page">
      <div className="admin-jobs-container">
        <div className="admin-jobs-header">
          <h1>Admin Job Management</h1>

          <Link to="/admin/jobs/create" className="add-job-btn">
            Add New Job
          </Link>
        </div>

        {/* Edit Form */}

        {editingJob && (
          <div className="edit-job-form">
            <h2>Edit Job</h2>

            <form onSubmit={handleUpdate}>
              <div>
                <label>Job Title</label>

                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                />
              </div>

              <br />

              <div>
                <label>Company</label>

                <input
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                />
              </div>

              <br />

              <div>
                <label>Location</label>

                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                />
              </div>

              <br />

              <div>
                <label>Salary</label>

                <input
                  type="number"
                  value={salary}
                  onChange={(e) => setSalary(e.target.value)}
                />
              </div>

              <br />

              <div>
                <label>Job Type</label>

                <select value={type} onChange={(e) => setType(e.target.value)}>
                  <option value="">Select Type</option>

                  <option value="Full-Time">Full-Time</option>

                  <option value="Part-Time">Part-Time</option>

                  <option value="Internship">Internship</option>
                </select>
              </div>

              <div className="edit-job-actions">
                <button type="submit" className="update-job-btn">
                  Update Job
                </button>

                <button
                  type="button"
                  className="cancel-job-btn"
                  onClick={handleCancel}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Job List */}

        {jobs.length === 0 ? (
          <div className="no-jobs">
            <h2>No Jobs Found</h2>
            <p>There are currently no jobs available.</p>
          </div>
        ) : (
          <div className="admin-jobs-list">
            {jobs.map((job) => (
              <div className="admin-job-card" key={job._id}>
                <h2>{job.title}</h2>

                <p>
                  <strong>Company:</strong> {job.company}
                </p>

                <p>
                  <strong>Location:</strong> {job.location}
                </p>

                <p>
                  <strong>Type:</strong> {job.type}
                </p>

                <p>
                  <strong>Salary:</strong> ₹{job.salary}
                </p>

                <p>
                  <strong>Created By:</strong> {job.createdBy?.name || "Admin"}
                </p>

                <div className="admin-job-actions">
                  <button
                    className="edit-job-btn"
                    onClick={() => handleEdit(job)}
                  >
                    Edit
                  </button>

                  <button
                    className="delete-job-btn"
                    onClick={() => handleDelete(job._id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminJobs;
