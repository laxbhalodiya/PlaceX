import { useEffect, useState } from "react";

import "./Navbar.css";

import { Link, useNavigate } from "react-router-dom";

import { jwtDecode } from "jwt-decode";

import API from "../../../api/api";

const Navbar = () => {
  const navigate = useNavigate();

  const [token, setToken] = useState(localStorage.getItem("token"));

  const [role, setRole] = useState(null);

  const [userName, setUserName] = useState("U");

  // =================================
  // Check Authentication
  // =================================

  const checkAuth = async () => {
    const currentToken = localStorage.getItem("token");

    setToken(currentToken);

    if (!currentToken) {
      setRole(null);
      setUserName("U");

      return;
    }

    try {
      const decoded = jwtDecode(currentToken);

      setRole(decoded.role);

      // Get latest user profile

      const response = await API.get("/users/profile");

      setUserName(
        response.data.name ? response.data.name.charAt(0).toUpperCase() : "U",
      );
    } catch (error) {
      console.error("Authentication/Profile error:", error);

      setRole(null);
      setUserName("U");
    }
  };

  // =================================
  // Check Authentication
  // =================================

  useEffect(() => {
    // Initial check

    checkAuth();

    // Listen for login/logout/profile update

    window.addEventListener("authChange", checkAuth);

    // Cleanup

    return () => {
      window.removeEventListener("authChange", checkAuth);
    };
  }, []);

  // =================================
  // Logout
  // =================================

  const handleLogout = () => {
    localStorage.removeItem("token");

    // Tell Navbar authentication changed

    window.dispatchEvent(new Event("authChange"));

    navigate("/login");
  };

  return (
    <nav>
      {/* Logo */}

      <h2>
        <Link to="/" className="logo">
          PlaceX
        </Link>
      </h2>

      {/* Navigation */}

      <ul>
        <li>
          <Link to="/">Home</Link>
        </li>

        <li>
          <Link to="/jobs">Jobs</Link>
        </li>

        {role === "student" && (
          <li>
            <Link to="/my-applications">My Applications</Link>
          </li>
        )}

        {role === "admin" && (
          <>
            <li>
              <Link to="/admin/dashboard">Admin Dashboard</Link>
            </li>

            <li>
              <Link to="/admin/applications">Admin Applications</Link>
            </li>

            <li>
              <Link to="/admin/jobs">Manage Jobs</Link>
            </li>
          </>
        )}

        <li>
          <Link to="/about">About</Link>
        </li>

        <li>
          <Link to="/contact">Contact</Link>
        </li>
      </ul>

      {/* Right Side */}

      <div className="nav-buttons">
        {!token ? (
          <>
            <Link to="/login">
              <button className="login-btn">Login</button>
            </Link>

            <Link to="/register">
              <button className="register-btn">Register</button>
            </Link>
          </>
        ) : (
          <>
            {/* Profile */}

            <button
              className="profile-btn"
              onClick={() => navigate("/profile")}
              title="My Profile"
            >
              {userName}
            </button>

            {/* Logout */}

            <button className="login-btn" onClick={handleLogout}>
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
