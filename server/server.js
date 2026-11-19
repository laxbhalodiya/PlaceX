const express = require("express");
require("dotenv").config();
const cors = require("cors");

const connectDB = require("./config/db");
const logger = require("./middleware/logger");  
const jobRoutes = require("./routes/jobs.routes");
const userRoutes = require("./routes/users.routes");
const applicationRoutes = require("./routes/application.routes");
const adminRoutes = require("./routes/admin.routes");
const contactRoutes = require("./routes/contact.routes");

const app = express();

app.use(logger);

app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api/jobs", jobRoutes);
app.use("/api/users", userRoutes);
app.use("/api/applications", applicationRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/contact", contactRoutes);

// Connect Database
connectDB();

const PORT = 5000;

app.get("/", (req, res) => {
    res.send("PlaceX Backend Running 🚀");
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});