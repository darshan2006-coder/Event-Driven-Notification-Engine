const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
require("dotenv").config();

const app = express();
const preferenceRoutes = require("./routes/preferenceRoutes");
const analyticsRoutes = require("./routes/analyticsRoutes");
const healthRoutes =
  require("./routes/healthRoutes");


app.use(cors());
app.use(helmet());
app.use(express.json());
app.use( "/api/preferences",preferenceRoutes);
app.use("/api/analytics", analyticsRoutes );
app.use( "/api/health", healthRoutes );

app.get("/", (req, res) => {
  res.json({
    project: "Event Driven Notification Engine",
    status: "Running",
    version: "1.0.0"
  });
});

module.exports = app;