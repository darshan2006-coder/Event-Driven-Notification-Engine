const { Notification } = require("../models");

async function getNotificationStats() {

  const total = await Notification.count();

  const sent = await Notification.count({
    where: { status: "SENT" }
  });

  const failed = await Notification.count({
    where: { status: "FAILED" }
  });

  const pending = await Notification.count({
    where: { status: "PENDING" }
  });

   const retrying = await Notification.count({
    where: { status: "RETRYING" }
  });

  return {
    total,
    sent,
    failed,
    pending,
    retrying
  };
}

module.exports = {
  getNotificationStats
};