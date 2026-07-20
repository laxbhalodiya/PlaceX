import "./Features.css";
import { FaCheckCircle, FaBuilding, FaBullseye, FaChartLine } from "react-icons/fa";

const Features = () => {
  return (
    <section className="features">

      <h2>Why Choose PlaceX?</h2>

      <p className="features-subtitle">
        Everything you need to start your career in one place.
      </p>

      <div className="features-container">

        <div className="feature-card">
          <FaCheckCircle className="feature-icon" />
          <h3>Verified Jobs</h3>
          <p>Apply only to trusted and verified job listings.</p>
        </div>

        <div className="feature-card">
          <FaBuilding className="feature-icon" />
          <h3>Top Companies</h3>
          <p>Get opportunities from leading companies across India.</p>
        </div>

        <div className="feature-card">
          <FaBullseye className="feature-icon" />
          <h3>Easy Apply</h3>
          <p>Apply for jobs with just a few clicks.</p>
        </div>

        <div className="feature-card">
          <FaChartLine className="feature-icon" />
          <h3>Career Growth</h3>
          <p>Discover internships and jobs to grow your career.</p>
        </div>

      </div>

    </section>
  );
};

export default Features;