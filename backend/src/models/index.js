const User = require("./User");
const UserPreference = require("./UserPreference");
const Notification = require("./Notification");
const NotificationTemplate = require("./NotificationTemplate");
const DeliveryLog = require("./DeliveryLog");
const DeadLetterQueue = require("./DeadLetterQueue");

// User ↔ Preferences
User.hasOne(UserPreference, {
  foreignKey: "UserId"
});
UserPreference.belongsTo(User, {
  foreignKey: "UserId"
});

// User ↔ Notifications
User.hasMany(Notification, {
  foreignKey: "UserId"
});
Notification.belongsTo(User, {
  foreignKey: "UserId"
});

// Notification ↔ Delivery Logs
Notification.hasMany(DeliveryLog, {
  foreignKey: "NotificationId"
});
DeliveryLog.belongsTo(Notification, {
  foreignKey: "NotificationId"
});

// Notification ↔ Dead Letter Queue
Notification.hasOne(DeadLetterQueue, {
  foreignKey: "NotificationId"
});
DeadLetterQueue.belongsTo(Notification, {
  foreignKey: "NotificationId"
});

module.exports = {
  User,
  UserPreference,
  Notification,
  NotificationTemplate,
  DeliveryLog,
  DeadLetterQueue
};