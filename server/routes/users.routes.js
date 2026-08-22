const express = require("express");

const router = express.Router();

const auth = require("../middleware/auth");

const {
    registerUser,
    loginUser,
    forgotPassword,
    resetPassword,
    getProfile,
    updateProfile,
    deleteProfile
} = require("../controllers/users.controller");


// ==============================
// Authentication Routes
// ==============================

router.post("/register", registerUser);

router.post("/login", loginUser);

router.post("/forgot-password", forgotPassword);

router.post("/reset-password/:token", resetPassword);


// ==============================
// Student Profile Routes
// ==============================

// Get logged-in user's profile
router.get(
    "/profile",
    auth,
    getProfile
);

// Update logged-in user's profile
router.put(
    "/profile",
    auth,
    updateProfile
);

// Delete logged-in user's profile
router.delete(
    "/profile",
    auth,
    deleteProfile
);


module.exports = router;