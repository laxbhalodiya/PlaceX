import { useEffect, useState } from "react";
import API from "../../api/api";
import "./AdminDashboard.css";

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardStats = async () => {
      try {
        const response = await API.get("/admin/dashboard");

        console.log("Dashboard Stats:", response.data);

        setStats(response.data);
      } catch (error) {
        console.error("Error fetching dashboard stats:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardStats();
  }, []);

  if (loading) {
    return <h2>Loading Dashboard...</h2>;
  }

  if (!stats) {
    return <h2>Failed to load dashboard</h2>;
  }

  return (
    <div className="admin-dashboard">
      <h1>Admin Dashboard</h1>

      <div className="dashboard-cards">
        <div className="dashboard-card">
          <h2>Total Jobs</h2>
          <p>{stats.totalJobs}</p>
        </div>

        <div className="dashboard-card">
          <h2>Total Applications</h2>
          <p>{stats.totalApplications}</p>
        </div>

        <div className="dashboard-card">
          <h2>Total Students</h2>
          <p>{stats.totalStudents}</p>
        </div>

        <div className="dashboard-card">
          <h2>Pending Applications</h2>
          <p>{stats.pendingApplications}</p>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
