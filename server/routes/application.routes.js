const express = require("express");

const auth = require("../middleware/auth");

const admin = require("../middleware/admin");

const {applyJob,getMyApplications,getAllApplications,updateApplicationStatus} = require("../controllers/application.controller");

const router = express.Router();

router.get("/my-applications",auth,getMyApplications);

router.get("/", auth, admin, getAllApplications);

router.post("/:jobId", auth, applyJob);

router.put("/:id/status", auth, admin, updateApplicationStatus);

module.exports = router;