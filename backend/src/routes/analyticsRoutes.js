const express = require("express");

const { Notification } = require("../models");

const router = express.Router();

router.get("/", async (req, res) => {

  const notifications =
    await Notification.findAll();

  const smsCount =
    notifications.filter(
      n => n.channel === "SMS"
    ).length;

  const emailCount =
    notifications.filter(
      n => n.channel === "EMAIL"
    ).length;

  const pushCount =
    notifications.filter(
      n => n.channel === "PUSH"
    ).length; 

  const successCount =
    notifications.filter(
      n => n.status === "SENT"
    ).length;

  const failedCount =
    notifications.filter(
      n => n.status === "FAILED"
    ).length;

  res.json({
    total: notifications.length,
    smsCount,
    emailCount,
    pushCount,
    successCount,
    failedCount
  });

});

module.exports = router;