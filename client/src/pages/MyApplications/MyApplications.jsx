import { useEffect, useState } from "react";
import API from "../../api/api";
import "./MyApplications.css";

const MyApplications = () => {
  const [applications, setApplications] = useState([]);

  useEffect(() => {
    const fetchApplications = async () => {
      try {
        const response = await API.get("/applications/my-applications");

        console.log("My Applications:", response.data);

        setApplications(response.data);
      } catch (error) {
        console.error("Error fetching applications:", error);
      }
    };

    fetchApplications();
  }, []);

  return (
    <div className="my-applications-page">
      <div className="my-applications-container">
        <div className="my-applications-header">
          <h1>My Applications</h1>

          <p>
            Track the jobs you have applied for and check your application
            status.
          </p>
        </div>

        {applications.length === 0 ? (
          <div className="no-applications">
            <h2>No Applications Found</h2>

            <p>You have not applied for any jobs yet.</p>
          </div>
        ) : (
          <div className="applications-list">
            {applications.map((application) => (
              <div className="application-card" key={application._id}>
                {application.job ? (
                  <>
                    <h2>{application.job.title}</h2>

                    <p>
                      <strong>Company:</strong> {application.job.company}
                    </p>

                    <p>
                      <strong>Location:</strong> {application.job.location}
                    </p>

                    <p>
                      <strong>Type:</strong> {application.job.type}
                    </p>

                    <p>
                      <strong>Salary:</strong> ₹{application.job.salary}
                    </p>

                    <p>
                      <strong>Status:</strong>
                    </p>

                    <span
                      className={`application-status ${
                        application.status === "Pending"
                          ? "status-pending"
                          : application.status === "Accepted"
                            ? "status-accepted"
                            : "status-rejected"
                      }`}
                    >
                      {application.status}
                    </span>
                  </>
                ) : (
                  <>
                    <h2>Job No Longer Available</h2>

                    <p>This job has been deleted.</p>

                    <p>
                      <strong>Status:</strong>
                    </p>

                    <span
                      className={`application-status ${
                        application.status === "Pending"
                          ? "status-pending"
                          : application.status === "Accepted"
                            ? "status-accepted"
                            : "status-rejected"
                      }`}
                    >
                      {application.status}
                    </span>
                  </>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyApplications;
