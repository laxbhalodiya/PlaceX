const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db");
const logger = require("./middleware/logger");  
const jobRoutes = require("./routes/jobs.routes");
const userRoutes = require("./routes/users.routes");

const app = express();

app.use(logger);

app.use(cors());
app.use(express.json());

app.use("/api/jobs", jobRoutes);
app.use("/api/users", userRoutes);

// Connect Database
connectDB();

const PORT = 5000;

app.get("/", (req, res) => {
    res.send("PlaceX Backend Running 🚀");
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});