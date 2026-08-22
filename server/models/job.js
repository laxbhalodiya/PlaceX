const mongoose = require("mongoose");

const jobSchema = new mongoose.Schema({

    title: {
        type: String,
        required: true
    },

    company: {
        type: String,
        required: true
    },

    location: {
        type: String,
        required: true
    },

    salary: {
        type: Number,
        required: true
    },

    type: {
        type: String,
        enum: ["Full-Time", "Part-Time", "Internship"],
        required: true
    },

    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    }

});

const Job = mongoose.model("Job", jobSchema);

module.exports = Job;