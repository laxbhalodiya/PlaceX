const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const crypto = require("crypto");

const User = require("../models/user");
const Application = require("../models/application");
const sendEmail = require("../utils/email");


// ==============================
// Register User
// ==============================

const registerUser = async (req, res) => {

    try {

        const {
            name,
            email,
            stream,
            contactNumber,
            password
        } = req.body;

        // Check contact number
        if (!/^[0-9]{10}$/.test(contactNumber)) {
            return res.status(400).json({
                message: "Contact number must be exactly 10 digits"
            });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create user
        const user = await User.create({
            name,
            email,
            stream,
            contactNumber,
            password: hashedPassword
        });

        res.status(201).json({
            message: "User Registered Successfully",
            user
        });

    } catch (error) {

        if (error.code === 11000) {

            return res.status(400).json({
                message: "Email already exists"
            });

        }

        res.status(500).json({
            message: error.message
        });

    }

};


// ==============================
// Login User
// ==============================

const loginUser = async (req, res) => {

    try {

        const {
            email,
            password
        } = req.body;

        // Find user
        const user = await User.findOne({
            email
        });

        // Check user
        if (!user) {

            return res.status(404).json({
                message: "User not found"
            });

        }

        // Compare password
        const isMatch = await bcrypt.compare(
            password,
            user.password
        );

        // Check password
        if (!isMatch) {

            return res.status(401).json({
                message: "Invalid Password"
            });

        }

        // Create JWT
        const token = jwt.sign(
            {
                id: user._id,
                role: user.role
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "7d"
            }
        );

        res.status(200).json({
            message: "Login Successful",
            token: token
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};


// ==============================
// Forgot Password
// ==============================

const forgotPassword = async (req, res) => {

    try {

        const {
            email
        } = req.body;

        // Find user by email
        const user = await User.findOne({
            email
        });

        if (!user) {

            return res.status(404).json({
                message: "User not found"
            });

        }

        // Generate reset token
        const resetToken =
            crypto.randomBytes(32).toString("hex");

        // Save token
        user.resetPasswordToken = resetToken;

        // Token expires after 15 minutes
        user.resetPasswordExpires =
            Date.now() + 15 * 60 * 1000;

        await user.save();

        // Reset password link
        const resetLink =
            `http://localhost:5173/reset-password/${resetToken}`;

        // Send email
        await sendEmail(
            user.email,
            "PlaceX - Reset Your Password",
            `
            <h2>Password Reset Request</h2>

            <p>Hello ${user.name},</p>

            <p>
                We received a request to reset your PlaceX password.
            </p>

            <p>
                Click the link below to reset your password:
            </p>

            <a href="${resetLink}">
                Reset Password
            </a>

            <p>
                This link will expire in 15 minutes.
            </p>

            <p>
                If you did not request a password reset,
                you can ignore this email.
            </p>
            `
        );

        res.status(200).json({
            message: "Password reset email sent successfully"
        });

    } catch (error) {

        console.error(
            "Forgot password error:",
            error
        );

        res.status(500).json({
            message: "Failed to send password reset email"
        });

    }

};


// ==============================
// Reset Password
// ==============================

const resetPassword = async (req, res) => {

    try {

        const {
            token
        } = req.params;

        const {
            password
        } = req.body;

        // Find user with valid token
        const user = await User.findOne({

            resetPasswordToken: token,

            resetPasswordExpires: {
                $gt: Date.now()
            }

        });

        // Check token
        if (!user) {

            return res.status(400).json({
                message: "Invalid or expired reset token"
            });

        }

        // Hash new password
        const hashedPassword =
            await bcrypt.hash(password, 10);

        // Update password
        user.password = hashedPassword;

        // Remove reset token
        user.resetPasswordToken = undefined;

        user.resetPasswordExpires = undefined;

        await user.save();

        res.status(200).json({
            message: "Password reset successfully"
        });

    } catch (error) {

        console.error(
            "Reset password error:",
            error
        );

        res.status(500).json({
            message: "Failed to reset password"
        });

    }

};


// ==============================
// Get Student Profile
// ==============================

const getProfile = async (req, res) => {

    try {

        const user = await User.findById(req.user.id)
            .select("-password -resetPasswordToken -resetPasswordExpires");

        if (!user) {

            return res.status(404).json({
                message: "User not found"
            });

        }

        res.status(200).json(user);

    } catch (error) {

        console.error(
            "Get profile error:",
            error
        );

        res.status(500).json({
            message: "Failed to fetch profile"
        });

    }

};


// ==============================
// Update Student Profile
// ==============================

const updateProfile = async (req, res) => {

    try {

        const {
            name,
            email,
            stream,
            contactNumber
        } = req.body;

        // Check contact number
        if (!/^[0-9]{10}$/.test(contactNumber)) {

            return res.status(400).json({
                message: "Contact number must be exactly 10 digits"
            });

        }

        // Find current user
        const user = await User.findById(req.user.id);

        if (!user) {

            return res.status(404).json({
                message: "User not found"
            });

        }

        // Check if another user already uses this email
        const existingUser = await User.findOne({
            email,
            _id: {
                $ne: req.user.id
            }
        });

        if (existingUser) {

            return res.status(400).json({
                message: "Email already exists"
            });

        }

        // Update profile
        user.name = name;
        user.email = email;
        user.stream = stream;
        user.contactNumber = contactNumber;

        await user.save();

        res.status(200).json({
            message: "Profile updated successfully",
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                stream: user.stream,
                contactNumber: user.contactNumber,
                role: user.role
            }
        });

    } catch (error) {

        console.error(
            "Update profile error:",
            error
        );

        res.status(500).json({
            message: "Failed to update profile"
        });

    }

};


// ==============================
// Delete Student Profile
// ==============================

const deleteProfile = async (req, res) => {

    try {

        // Find user
        const user = await User.findById(req.user.id);

        if (!user) {

            return res.status(404).json({
                message: "User not found"
            });

        }

        // Delete user's applications
        await Application.deleteMany({
            applicant: req.user.id
        });

        // Delete user
        await User.findByIdAndDelete(req.user.id);

        res.status(200).json({
            message: "Profile deleted successfully"
        });

    } catch (error) {

        console.error(
            "Delete profile error:",
            error
        );

        res.status(500).json({
            message: "Failed to delete profile"
        });

    }

};


// ==============================
// Export Controllers
// ==============================

module.exports = {

    registerUser,

    loginUser,

    forgotPassword,

    resetPassword,

    getProfile,

    updateProfile,

    deleteProfile

};