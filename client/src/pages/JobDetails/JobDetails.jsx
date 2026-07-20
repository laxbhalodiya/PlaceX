import { jobs } from "../../data/jobs";
import { useNavigate, useParams } from "react-router-dom";
import "./JobDetails.css";


const JobDetails = () => {
  const { id } = useParams();

  const navigate = useNavigate();

  const job = jobs.find((job) => job.id === Number(id));

  if (!job) {
    return <h1>Job Not Found</h1>;
  }

  return (
  <section className="job-details">
    <div className="job-details-card">
      <h1>{job.title}</h1>
      <h2>{job.company}</h2>

      <p>📍 {job.location}</p>
      <p>💼 {job.type}</p>
      <p>💰 {job.salary}</p>

      <button>Apply Now</button>

      <button className="back-btn" onClick={() => navigate("/jobs")} > ← Back to Jobs </button>
    </div>
  </section>
  );
};

export default JobDetails;