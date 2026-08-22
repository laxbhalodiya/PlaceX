import { useEffect, useMemo, useState } from "react";

import API from "../../api/api";

import "./AdminApplications.css";


const AdminApplications = () => {

    const [applications, setApplications] = useState([]);

    const [search, setSearch] = useState("");

    const [streamFilter, setStreamFilter] = useState("All");

    const [selectedStudent, setSelectedStudent] = useState(null);

    const [loading, setLoading] = useState(true);


    // ==============================
    // Fetch Applications
    // ==============================

    useEffect(() => {

        const fetchApplications = async () => {

            try {

                const response = await API.get("/applications");

                console.log(
                    "All Applications:",
                    response.data
                );

                setApplications(response.data);

            } catch (error) {

                console.error(
                    "Error fetching applications:",
                    error
                );

            } finally {

                setLoading(false);

            }

        };

        fetchApplications();

    }, []);


    // ==============================
    // Update Application Status
    // ==============================

    const updateStatus = async (id, status) => {

        try {

            const response = await API.put(
                `/applications/${id}/status`,
                {
                    status: status
                }
            );

            console.log(
                "Status Updated:",
                response.data
            );


            // Update application in UI

            setApplications((prevApplications) =>

                prevApplications.map((application) =>

                    application._id === id

                        ? {
                            ...application,
                            status: status
                        }

                        : application

                )

            );

        } catch (error) {

            console.error(
                "Error updating application:",
                error
            );

            alert(
                error.response?.data?.message ||
                "Failed to update application"
            );

        }

    };


    // ==============================
    // Available Streams
    // ==============================

    const streams = useMemo(() => {

        const predefinedStreams = [
            "BCA",
            "B.Sc.IT",
            "B.Tech",
            "BBA"
        ];

        const databaseStreams = applications
            .map(
                (application) =>
                    application.applicant?.stream
            )
            .filter(Boolean);


        const allStreams = [
            ...predefinedStreams,
            ...databaseStreams
        ];


        // Remove duplicates
        return [...new Set(allStreams)];

    }, [applications]);


    // ==============================
    // Search + Filter
    // ==============================

    const filteredApplications = useMemo(() => {

        const searchText =
            search.toLowerCase().trim();


        return applications.filter((application) => {

            const studentName =
                application.applicant?.name?.toLowerCase() || "";

            const studentEmail =
                application.applicant?.email?.toLowerCase() || "";

            const studentStream =
                application.applicant?.stream?.toLowerCase() || "";

            const jobTitle =
                application.job?.title?.toLowerCase() || "";


            // Search name, email, stream and job
            const matchesSearch =
                studentName.includes(searchText) ||
                studentEmail.includes(searchText) ||
                studentStream.includes(searchText) ||
                jobTitle.includes(searchText);


            // Stream filter
            let matchesStream = true;


            if (streamFilter !== "All") {

                const applicationStream =
                    application.applicant?.stream
                        ?.toLowerCase()
                        .replace(/\s/g, "")
                        .replace(/\./g, "") || "";

                const selectedStream =
                    streamFilter
                        .toLowerCase()
                        .replace(/\s/g, "")
                        .replace(/\./g, "");


                matchesStream =
                    applicationStream === selectedStream;

            }


            return (
                matchesSearch &&
                matchesStream
            );

        });

    }, [applications, search, streamFilter]);


    // ==============================
    // Loading
    // ==============================

    if (loading) {

        return (

            <div className="admin-applications-page">

                <div className="admin-applications-container">

                    <div className="loading-applications">
                        Loading Applications...
                    </div>

                </div>

            </div>

        );

    }


    return (

        <div className="admin-applications-page">

            <div className="admin-applications-container">


                {/* ==============================
                    Header
                ============================== */}

                <div className="admin-applications-header">

                    <h1>
                        All Applications
                    </h1>

                    <p>
                        Review and manage student job applications.
                    </p>

                </div>


                {/* ==============================
                    Search + Filter
                ============================== */}

                <div className="application-filters">

                    <div className="search-box">

                        <input
                            type="text"
                            placeholder="Search by student name, email, stream or job..."
                            value={search}
                            onChange={(e) =>
                                setSearch(e.target.value)
                            }
                        />

                    </div>


                    <div className="stream-filter">

                        <label>
                            Stream
                        </label>

                        <select
                            value={streamFilter}
                            onChange={(e) =>
                                setStreamFilter(e.target.value)
                            }
                        >

                            <option value="All">
                                All Streams
                            </option>

                            {streams.map((stream) => (

                                <option
                                    key={stream}
                                    value={stream}
                                >
                                    {stream}
                                </option>

                            ))}

                        </select>

                    </div>

                </div>


                {/* ==============================
                    Results Count
                ============================== */}

                <div className="application-result-count">

                    Showing{" "}
                    <strong>
                        {filteredApplications.length}
                    </strong>{" "}
                    application
                    {filteredApplications.length !== 1
                        ? "s"
                        : ""}

                </div>


                {/* ==============================
                    No Applications
                ============================== */}

                {applications.length === 0 ? (

                    <div className="no-admin-applications">

                        <h2>
                            No Applications Found
                        </h2>

                        <p>
                            There are currently no student applications.
                        </p>

                    </div>

                ) : filteredApplications.length === 0 ? (

                    <div className="no-admin-applications">

                        <h2>
                            No Matching Applications
                        </h2>

                        <p>
                            Try changing your search or stream filter.
                        </p>

                    </div>

                ) : (

                    /* ==============================
                       Applications Table
                    ============================== */

                    <div className="applications-table-wrapper">

                        <table className="applications-table">

                            <thead>

                                <tr>

                                    <th>
                                        Student
                                    </th>

                                    <th>
                                        Email
                                    </th>

                                    <th>
                                        Stream
                                    </th>

                                    <th>
                                        Job
                                    </th>

                                    <th>
                                        Company
                                    </th>

                                    <th>
                                        Status
                                    </th>

                                    <th>
                                        Action
                                    </th>

                                </tr>

                            </thead>


                            <tbody>

                                {filteredApplications.map(
                                    (application) => (

                                        <tr
                                            key={application._id}
                                        >

                                            {/* Student */}

                                            <td>

                                                {application.applicant ? (

                                                    <button
                                                        className="student-name-btn"
                                                        onClick={() =>
                                                            setSelectedStudent(
                                                                application.applicant
                                                            )
                                                        }
                                                    >
                                                        {
                                                            application
                                                                .applicant
                                                                .name
                                                        }
                                                    </button>

                                                ) : (

                                                    <span className="deleted-user">
                                                        User Deleted
                                                    </span>

                                                )}

                                            </td>


                                            {/* Email */}

                                            <td>

                                                {
                                                    application
                                                        .applicant
                                                        ?.email ||
                                                    "Not Available"
                                                }

                                            </td>


                                            {/* Stream */}

                                            <td>

                                                {
                                                    application
                                                        .applicant
                                                        ?.stream ||
                                                    "Not Available"
                                                }

                                            </td>


                                            {/* Job */}

                                            <td>

                                                {
                                                    application
                                                        .job
                                                        ?.title ||
                                                    "Job No Longer Available"
                                                }

                                            </td>


                                            {/* Company */}

                                            <td>

                                                {
                                                    application
                                                        .job
                                                        ?.company ||
                                                    "Not Available"
                                                }

                                            </td>


                                            {/* Status */}

                                            <td>

                                                <span
                                                    className={
                                                        `admin-application-status ${
                                                            application.status ===
                                                            "Pending"
                                                                ? "admin-status-pending"
                                                                : application.status ===
                                                                  "Accepted"
                                                                    ? "admin-status-accepted"
                                                                    : "admin-status-rejected"
                                                        }`
                                                    }
                                                >
                                                    {
                                                        application.status
                                                    }
                                                </span>

                                            </td>


                                            {/* Actions */}

                                            <td>

                                                <div className="application-actions">

                                                    <button
                                                        className="accept-btn"
                                                        onClick={() =>
                                                            updateStatus(
                                                                application._id,
                                                                "Accepted"
                                                            )
                                                        }
                                                        disabled={
                                                            application.status ===
                                                            "Accepted"
                                                        }
                                                    >
                                                        Accept
                                                    </button>


                                                    <button
                                                        className="reject-btn"
                                                        onClick={() =>
                                                            updateStatus(
                                                                application._id,
                                                                "Rejected"
                                                            )
                                                        }
                                                        disabled={
                                                            application.status ===
                                                            "Rejected"
                                                        }
                                                    >
                                                        Reject
                                                    </button>

                                                </div>

                                            </td>

                                        </tr>

                                    )
                                )}

                            </tbody>

                        </table>

                    </div>

                )}


                {/* ==============================
                    Student Profile Modal
                ============================== */}

                {selectedStudent && (

                    <div
                        className="student-profile-overlay"
                        onClick={() =>
                            setSelectedStudent(null)
                        }
                    >

                        <div
                            className="student-profile-modal"
                            onClick={(e) =>
                                e.stopPropagation()
                            }
                        >

                            <div className="student-profile-header">

                                <h2>
                                    Student Profile
                                </h2>

                                <button
                                    className="close-profile-btn"
                                    onClick={() =>
                                        setSelectedStudent(null)
                                    }
                                >
                                    ×
                                </button>

                            </div>


                            <div className="student-profile-info">


                                <div className="student-profile-item">

                                    <strong>
                                        Name
                                    </strong>

                                    <span>
                                        {
                                            selectedStudent.name
                                        }
                                    </span>

                                </div>


                                <div className="student-profile-item">

                                    <strong>
                                        Email
                                    </strong>

                                    <span>
                                        {
                                            selectedStudent.email
                                        }
                                    </span>

                                </div>


                                <div className="student-profile-item">

                                    <strong>
                                        Stream
                                    </strong>

                                    <span>
                                        {
                                            selectedStudent.stream ||
                                            "Not Available"
                                        }
                                    </span>

                                </div>


                                <div className="student-profile-item">

                                    <strong>
                                        Contact Number
                                    </strong>

                                    <span>
                                        {
                                            selectedStudent.contactNumber ||
                                            "Not Available"
                                        }
                                    </span>

                                </div>

                            </div>


                            <p className="admin-profile-note">
                                Admin can view this profile but cannot
                                edit student information.
                            </p>


                            <button
                                className="profile-close-button"
                                onClick={() =>
                                    setSelectedStudent(null)
                                }
                            >
                                Close
                            </button>

                        </div>

                    </div>

                )}

            </div>

        </div>

    );

};

export default AdminApplications;