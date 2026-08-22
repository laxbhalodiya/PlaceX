import "./About.css";

const About = () => {
    return (
    <div className="about-page">

        <div className="about-container">

            <div className="about-header">
                <h1>About PlaceX</h1>

                <p>
                    PlaceX is a campus placement and job portal designed
                    to connect students with job and internship
                    opportunities.
                </p>
            </div>

            <div className="about-content">

                <div className="about-card">
                    <h2>Our Purpose</h2>

                    <p>
                        The main purpose of PlaceX is to make the
                        placement process simple, organized, and
                        accessible for students and administrators.
                    </p>
                </div>

                <div className="about-card">
                    <h2>For Students</h2>

                    <p>
                        Students can browse available jobs, search for
                        suitable opportunities, view job details, apply
                        for jobs, and track their applications.
                    </p>
                </div>

                <div className="about-card">
                    <h2>For Administrators</h2>

                    <p>
                        Administrators can manage job postings, add new
                        jobs, edit existing jobs, delete jobs, and
                        manage student applications.
                    </p>
                </div>

                <div className="about-card">
                    <h2>Our Goal</h2>

                    <p>
                        Our goal is to provide a simple and user-friendly
                        platform that helps students discover
                        opportunities and makes placement management
                        easier.
                    </p>
                </div>

            </div>

        </div>

    </div>
);
};

export default About;