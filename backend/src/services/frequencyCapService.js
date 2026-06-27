const { Op } = require("sequelize");
const { Notification } = require("../models");

async function canSendNotification(userId, dailyLimit) {

  const startOfDay = new Date();
  startOfDay.setHours(0, 0, 0, 0);

  const count = await Notification.count({
    where: {
      UserId: userId,
      createdAt: {
        [Op.gte]: startOfDay
      }
    }
  });

  return count < dailyLimit;
}

module.exports = {
  canSendNotification
};