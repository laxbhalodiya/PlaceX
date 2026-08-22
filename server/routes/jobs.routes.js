const express = require("express");

const auth = require("../middleware/auth");

const admin = require("../middleware/admin");

const { getAllJobs, createJob, getJobById, updateJob, deleteJob } = require("../controllers/jobs.controller");

const router = express.Router();

router.get("/", auth, getAllJobs);

router.post("/", auth, admin, createJob);

router.get("/:id", auth, getJobById);

router.put("/:id", auth, admin, updateJob);

router.delete("/:id", auth, admin, deleteJob);  

module.exports = router;