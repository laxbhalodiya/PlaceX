import { Routes, Route } from "react-router-dom";
import ProtectedRoute from "./components/ProtectedRoute/ProtectedRoute";

import Navbar from "./components/layout/Navbar/Navbar";

import Home from "./pages/Home/Home";
import About from "./pages/About/About";
import Contact from "./pages/Contact/Contact";
import Jobs from "./pages/Jobs/Jobs";
import Login from "./pages/Login/Login";
import Register from "./pages/Register/Register";
import JobDetails from "./pages/JobDetails/JobDetails";
import MyApplications from "./pages/MyApplications/MyApplications";
import AdminApplications from "./pages/AdminApplications/AdminApplications";
import AdminJobs from "./pages/AdminJobs/AdminJobs";
import AdminCreateJob from "./pages/AdminCreateJob/AdminCreateJob";
import AdminDashboard from "./pages/AdminDashboard/AdminDashboard";
import ResetPassword from "./pages/ResetPassword/ResetPassword";
import ForgotPassword from "./pages/ForgotPassword/ForgotPassword";
import Profile from "./pages/Profile/Profile";

function App() {
    return (
        <>
            <Navbar />

            <Routes>

                <Route
                    path="/"
                    element={<Home />}
                />

                <Route
                    path="/about"
                    element={<About />}
                />

                <Route
                    path="/contact"
                    element={<Contact />}
                />

                <Route
                    path="/jobs"
                    element={
                        <ProtectedRoute>
                            <Jobs />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/jobs/:id"
                    element={
                        <ProtectedRoute>
                            <JobDetails />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/login"
                    element={<Login />}
                />

                <Route
                    path="/register"
                    element={<Register />}
                />

                <Route
                    path="/forgot-password"
                    element={<ForgotPassword />}
                />

                <Route
                    path="/reset-password/:token"
                    element={<ResetPassword />}
                />

                <Route
                    path="/profile"
                    element={
                        <ProtectedRoute>
                            <Profile />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/my-applications"
                    element={
                        <ProtectedRoute>
                            <MyApplications />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/admin/dashboard"
                    element={
                        <ProtectedRoute role="admin">
                            <AdminDashboard />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/admin/applications"
                    element={
                        <ProtectedRoute role="admin">
                            <AdminApplications />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/admin/jobs"
                    element={
                        <ProtectedRoute role="admin">
                            <AdminJobs />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/admin/jobs/create"
                    element={
                        <ProtectedRoute role="admin">
                            <AdminCreateJob />
                        </ProtectedRoute>
                    }
                />

            </Routes>
        </>
    );
}

export default App;