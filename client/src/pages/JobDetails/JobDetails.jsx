import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { jwtDecode } from "jwt-decode";
import API from "../../api/api";
import "./JobDetails.css";

const JobDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);

  // Get logged-in user's role
  const token = localStorage.getItem("token");

  let role = null;

  if (token) {
    try {
      const decoded = jwtDecode(token);
      role = decoded.role;
    } catch (error) {
      console.error("Invalid token");
    }
  }

  useEffect(() => {
    const fetchJob = async () => {
      try {
        const response = await API.get(`/jobs/${id}`);

        console.log("Job Details:", response.data);

        setJob(response.data);
      } catch (error) {
        console.error("Error fetching job:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchJob();
  }, [id]);

  const handleApply = async () => {
    try {
      const response = await API.post(`/applications/${job._id}`);

      console.log("Application:", response.data);

      alert("Application submitted successfully!");
    } catch (error) {
      console.error("Error applying:", error);

      alert(error.response?.data?.message || "Failed to apply for this job");
    }
  };

  if (loading) {
    return <h2>Loading...</h2>;
  }

  if (!job) {
    return <h2>Job Not Found</h2>;
  }

  return (
    <div className="job-details">
      <div className="job-details-card">
        <h1>{job.title}</h1>

        <h2>{job.company}</h2>

        <p>
          📍 <strong>Location:</strong> {job.location}
        </p>

        <p>
          💼 <strong>Job Type:</strong> {job.type}
        </p>

        <p>
          💰 <strong>Salary:</strong> ₹{job.salary}
        </p>

        <div className="job-details-actions">
          <button className="apply-btn" onClick={handleApply}>
            Apply Now
          </button>

          <button className="back-btn" onClick={() => navigate("/jobs")}>
            ← Back to Jobs
          </button>
        </div>
      </div>
    </div>

  );
};

export default JobDetails;
