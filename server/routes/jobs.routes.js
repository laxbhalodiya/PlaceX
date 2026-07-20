const express = require("express");

const auth = require("../middleware/auth");

const { getAllJobs, createJob, getJobById, updateJob, deleteJob } = require("../controllers/jobs.controller");

const router = express.Router();

router.get("/", getAllJobs);

router.post("/", auth, createJob);

router.get("/:id", getJobById);

router.put("/:id", updateJob);

router.delete("/:id", deleteJob);

module.exports = router;