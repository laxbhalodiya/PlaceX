const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({

    name: {
        type: String,
        required: true
    },

    email: {
        type: String,
        required: true,
        unique: true
    },

    stream: {
        type: String,
        enum: ["BCA", "B.Sc.IT", "B.Tech", "BBA"],
        required: true
    },

    contactNumber: {
        type: String,
        required: true,
        match: /^[0-9]{10}$/
    },

    password: {
        type: String,
        required: true
    },

    role: {
        type: String,
        enum: ["student", "admin"],
        default: "student"
    },

    resetPasswordToken: {
        type: String
    },

    resetPasswordExpires: {
        type: Date
    }

});

const User = mongoose.model("User", userSchema);

module.exports = User;