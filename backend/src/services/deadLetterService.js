const { DeadLetterQueue } = require("../models");

async function moveToDeadLetter(notificationId, reason) {

  await DeadLetterQueue.create({
    NotificationId: notificationId,
    reason
  });

  console.log(
    `☠️ Notification ${notificationId} moved to DLQ`
  );
}

module.exports = {
  moveToDeadLetter
};