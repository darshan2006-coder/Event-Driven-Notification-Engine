const {
  User,
  Notification,
  UserPreference,
  NotificationTemplate
} = require("../models");

const isQuietHours = require("../utils/quietHours");
const { canSendNotification } = require("./frequencyCapService");
const { canSendUnderDND } = require("./dndService");

async function sendTransactionDebit(userId, amount) {

  const preferences = await UserPreference.findOne({
    where: { UserId: userId }
  });

  // Frequency capping 

  const allowed = await canSendNotification(
    userId,
    preferences.dailyLimit
  );

  if (!allowed) {
    console.log("🚫 Daily notification limit reached.");
    return;
  }

  // TRAI DND Compliance

  const allowedByDND = canSendUnderDND(
  "TRANSACTION_DEBIT",
  preferences.dndEnabled
);

if (!allowedByDND) {
  console.log("📵 Blocked due to TRAI DND compliance.");
  return;
}

  // Quiet Hours Logic
  const criticalEvents = [
    "TRANSACTION_DEBIT",
    "OTP_NOTIFICATION",
    "SUSPICIOUS_ACTIVITY"
  ];

  if (
    !criticalEvents.includes("TRANSACTION_DEBIT") &&
    isQuietHours(
      preferences.quietHoursStart,
      preferences.quietHoursEnd
    )
  ) {
    console.log("🌙 Quiet hours active. Notification delayed.");
    return;
  }

   // SMS preference
   
  if (!preferences?.smsEnabled) {
    console.log("SMS disabled for user");
    return;
  }

  //  Template

  const template = await NotificationTemplate.findOne({
    where: {
      eventType: "TRANSACTION_DEBIT",
      language: "en"
    }
  });

  let message = template.body
    .replace("{{name}}", "Darshan")
    .replace("{{amount}}", amount);

  // Create notification

  const user = await User.findByPk(userId);

  const notification = await user.createNotification({
    eventType: "TRANSACTION_DEBIT",
    channel: "SMS",
    status: "SENT",
    retryCount: 0
  });

  console.log(notification.toJSON());

  console.log("📩 SMS SENT:");
  console.log(message);
}

module.exports = {
  sendTransactionDebit
};