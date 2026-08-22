const User = require("../models/user");
const Job = require("../models/job");
const Application = require("../models/application");

const getDashboardStats = async (req, res) => {
    try {

        const totalJobs = await Job.countDocuments();

        const totalApplications = await Application.countDocuments();

        const totalStudents = await User.countDocuments({
            role: "student"
        });

        const pendingApplications = await Application.countDocuments({
            status: "Pending"
        });

        res.status(200).json({
            totalJobs,
            totalApplications,
            totalStudents,
            pendingApplications
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
};

module.exports = {
    getDashboardStats
};