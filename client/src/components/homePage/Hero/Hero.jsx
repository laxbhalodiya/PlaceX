import "./Hero.css";
import HeroImage from "../../../assets/images/hero.svg";

const Hero = () => {
  return (
    <section className="hero">
      {/* Left Side */}
      <div className="hero-left">
        <h1>
          Your <span>Dream Job</span> Starts Here
        </h1>

        <p>
          Discover thousands of verified jobs, internships, and campus
          placements from India's leading companies.
        </p>

        <div className="hero-buttons">
          <button className="primary-btn">Find Jobs</button>
          <button className="secondary-btn">Register Now</button>
        </div>

        {/* Statistics */}
        <div className="hero-stats">
          <div className="stat">
            <h3>10K+</h3>
            <p>Students Placed</p>
          </div>

          <div className="stat">
            <h3>500+</h3>
            <p>Hiring Companies</p>
          </div>

          <div className="stat">
            <h3>20K+</h3>
            <p>Jobs Posted</p>
          </div>
        </div>
      </div>

      {/* Right Side */}
      <div className="hero-right">
        <img src={HeroImage} alt="Hero Illustration" />
      </div>
    </section>
  );
};

export default Hero;