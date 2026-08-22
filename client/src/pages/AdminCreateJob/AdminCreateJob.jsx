import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../../api/api";
import "./AdminCreateJob.css";

const AdminCreateJob = () => {
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [company, setCompany] = useState("");
  const [location, setLocation] = useState("");
  const [salary, setSalary] = useState("");
  const [type, setType] = useState("");

  const handleCreateJob = async (e) => {
    e.preventDefault();

    try {
      const response = await API.post("/jobs", {
        title,
        company,
        location,
        salary: Number(salary),
        type,
      });

      console.log("Created Job:", response.data);

      alert("Job created successfully!");

      navigate("/admin/jobs");
    } catch (error) {
      console.error("Error creating job:", error);

      alert(error.response?.data?.message || "Failed to create job");
    }
  };

  return (
    <div className="admin-create-job-page">
      <div className="admin-create-job-container">
        <h1>Add New Job</h1>

        <form onSubmit={handleCreateJob}>
          <div className="create-job-field">
            <label>Job Title</label>

            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter job title"
              required
            />
          </div>

          <div className="create-job-field">
            <label>Company</label>

            <input
              type="text"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              placeholder="Enter company name"
              required
            />
          </div>

          <div className="create-job-field">
            <label>Location</label>

            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="Enter job location"
              required
            />
          </div>

          <div className="create-job-field">
            <label>Salary</label>

            <input
              type="number"
              value={salary}
              onChange={(e) => setSalary(e.target.value)}
              placeholder="Enter salary"
              required
            />
          </div>

          <div className="create-job-field">
            <label>Job Type</label>

            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
              required
            >
              <option value="">Select Type</option>

              <option value="Full-Time">Full-Time</option>

              <option value="Part-Time">Part-Time</option>

              <option value="Internship">Internship</option>
            </select>
          </div>

          <div className="create-job-actions">
            <button type="submit" className="create-job-btn">
              Create Job
            </button>

            <button
              type="button"
              className="cancel-create-job-btn"
              onClick={() => navigate("/admin/jobs")}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AdminCreateJob;
