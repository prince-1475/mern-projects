const dns = require("dns");
dns.setServers(["8.8.8.8"]);

require("dotenv").config();

const express = require("express");
const cors = require("cors");

const dbConnect = require("./config/database");
const userRoutes = require("./routes/user");

const app = express();
const PORT = process.env.PORT || 4000;

// Middleware
app.use(
  cors({
    origin: "*",
  })
);

app.use(express.json());

// Routes
app.use("/api/v1", userRoutes);

// Home route
app.get("/", (req, res) => {
  res.send("<h1>Backend is Running and this is '/' Route</h1>");
});

// Start server
app.listen(PORT, () => {
  console.log(`THE SERVER IS UP AND RUNNING AT PORT ${PORT}`);
});

// Connect to database
dbConnect();