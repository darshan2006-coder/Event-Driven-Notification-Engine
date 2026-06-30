const {
  User,
  Notification,
  UserPreference,
  NotificationTemplate
} = require("../models");

const isQuietHours = require("../utils/quietHours");
const { canSendNotification } = require("./frequencyCapService");
const { canSendUnderDND } = require("./dndService");
const { getIO } = require("../socket");

async function sendTransactionDebit(userId, amount) {

  console.log("1️⃣ Starting notification service");

  const preferences = await UserPreference.findOne({
    where: { UserId: userId }
  });

  if (!preferences) {
    console.log("❌ User preferences not found");
    return;
  }

  console.log("2️⃣ Preferences:", preferences.toJSON());

  /*-- Frequency Capping --*/

  const allowed = await canSendNotification(
    userId,
    preferences.dailyLimit
  );

  console.log("3️⃣ Frequency cap passed:", allowed);

  if (!allowed) {
    console.log("🚫 Daily notification limit reached.");
    return;
  }

  /*-- TRAI DND Compliance --*/

  const allowedByDND = canSendUnderDND(
    "TRANSACTION_DEBIT",
    preferences.dndEnabled
  );

  console.log("4️⃣ DND check passed:", allowedByDND);

  if (!allowedByDND) {
    console.log("📵 Blocked due to TRAI DND compliance.");
    return;
  }

  /*-- Quiet Hours Logic --*/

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

  /*-- SMS Preference --*/

  if (!preferences.smsEnabled) {
    console.log("📵 SMS disabled for user");
    return;
  }

  /*-- Notification Template --*/

  const template = await NotificationTemplate.findOne({
    where: {
      eventType: "TRANSACTION_DEBIT",
      language: "en"
    }
  });

  if (!template) {
    console.log("❌ Notification template not found");
    return;
  }

  console.log("5️⃣ Template loaded");

  const message = template.body
    .replace("{{name}}", "Darshan")
    .replace("{{amount}}", amount);

  /*-- Create Notification --*/

  const user = await User.findByPk(userId);

  console.log("6️⃣ User found:", !!user);

  if (!user) {
    console.log("❌ User not found");
    return;
  }

  const notification = await user.createNotification({
    eventType: "TRANSACTION_DEBIT",
    channel: "SMS",
    status: "SENT",
    retryCount: 0
  });

  console.log("7️⃣ Notification created");

  console.log(notification.toJSON());

  console.log("📩 SMS SENT:");
  console.log(message);

  try {

  const io = getIO();

  io.to(`user:${userId}`).emit(
  "notification",
  {
    type: "TRANSACTION_DEBIT",
    userId,
    message,
    timestamp: new Date()
  }
);

  console.log("🔔 Real-time notification emitted");

} catch (error) {

  console.log(
    "⚠️ Socket server not available"
  );
}
}

module.exports = {
  sendTransactionDebit
};