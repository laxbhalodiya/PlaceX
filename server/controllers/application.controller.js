const Application = require("../models/application");


// ===============================
// APPLY FOR JOB
// ===============================

const applyJob = async (req, res) => {

    try {

        // Only students can apply
        if (req.user.role !== "student") {

            return res.status(403).json({
                message: "Only students can apply for jobs"
            });

        }

        // Check if already applied
        const existingApplication = await Application.findOne({
            job: req.params.jobId,
            applicant: req.user.id
        });

        if (existingApplication) {

            return res.status(400).json({
                message: "You have already applied for this job"
            });

        }

        // Create application
        const application = await Application.create({
            job: req.params.jobId,
            applicant: req.user.id
        });

        res.status(201).json({
            message: "Applied Successfully",
            data: application
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};


// ===============================
// GET MY APPLICATIONS
// ===============================

const getMyApplications = async (req, res) => {

    try {

        const applications = await Application.find({
            applicant: req.user.id
        }).populate("job");

        res.status(200).json(applications);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};


// ===============================
// GET ALL APPLICATIONS
// ADMIN ONLY
// ===============================

const getAllApplications = async (req, res) => {

    try {

        const applications = await Application.find()
            .populate("job")
            .populate(
                "applicant",
                "name email stream contactNumber role"
            );

        res.status(200).json(applications);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};


// ===============================
// UPDATE APPLICATION STATUS
// ADMIN ONLY
// ===============================

const updateApplicationStatus = async (req, res) => {

    try {

        const { status } = req.body;

        // Check valid status
        if (!["Pending", "Accepted", "Rejected"].includes(status)) {

            return res.status(400).json({
                message: "Invalid status"
            });

        }

        const application = await Application.findByIdAndUpdate(
            req.params.id,
            { status },
            { new: true }
        )
            .populate("job")
            .populate(
                "applicant",
                "name email stream contactNumber role"
            );

        if (!application) {

            return res.status(404).json({
                message: "Application not found"
            });

        }

        res.status(200).json({
            message: "Application status updated successfully",
            data: application
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};


// ===============================
// EXPORT
// ===============================

module.exports = {

    applyJob,

    getMyApplications,

    getAllApplications,

    updateApplicationStatus

};