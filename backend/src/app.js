const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(helmet());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    project: "Event Driven Notification Engine",
    status: "Running",
    version: "1.0.0"
  });
});

module.exports = app;