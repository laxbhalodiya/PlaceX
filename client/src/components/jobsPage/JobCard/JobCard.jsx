import "./JobCard.css";
import { Link } from "react-router-dom";

const JobCard = ({ jobs }) => {
  return (
    <section className="jobs-container">
      {jobs.length === 0 ? (
        <h2 className="no-job">No Jobs Found 😔</h2>
      ) : (
        jobs.map((job) => (
          <div className="job-card" key={job._id}>
            <h2>{job.title}</h2>
            <h4>{job.company}</h4>
            <p>📍 {job.location}</p>
            <p>💼 {job.type}</p>
            <p>💰 {job.salary}</p>
            <Link to={`/jobs/${job._id}`}>
              <button>View Details</button>
            </Link>
          </div>
        ))
      )}
    </section>
  );
};

export default JobCard;
