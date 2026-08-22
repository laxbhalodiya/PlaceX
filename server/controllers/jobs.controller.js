const Job = require("../models/job");

const getAllJobs = async (req, res) => {

    try {

        const jobs = await Job.find().populate("createdBy", "name email");

        res.status(200).json(jobs);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

const createJob = async (req, res) => {

    try {

        console.log(req.user);

        const jobData = {
            ...req.body,
            createdBy: req.user.id
        };

        const job = await Job.create(jobData);

        res.status(201).json({
            message: "Job Created Successfully",
            data: job
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

const getJobById = async (req, res) => {

    try {

        const job = await Job.findById(req.params.id);

        if (!job) {
            return res.status(404).json({
                message: "Job not found"
            });
        }

        res.status(200).json(job);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

const updateJob = async (req, res) => {

    try {

        const job = await Job.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!job) {
            return res.status(404).json({
                message: "Job not found"
            });
        }

        res.status(200).json({
            message: "Job Updated Successfully",
            data: job
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

const deleteJob = async (req, res) => {

    try {

        const job = await Job.findByIdAndDelete(req.params.id);

        if (!job) {
            return res.status(404).json({
                message: "Job not found"
            });
        }

        res.status(200).json({
            message: "Job Deleted Successfully"
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

module.exports = {
    getAllJobs,
    createJob,
    getJobById,
    updateJob,
    deleteJob
};