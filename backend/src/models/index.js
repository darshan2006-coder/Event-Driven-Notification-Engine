const User = require("./User");
const UserPreference = require("./UserPreference");
const Notification = require("./Notification");
const NotificationTemplate = require("./NotificationTemplate");
const DeliveryLog = require("./DeliveryLog");
const DeadLetterQueue = require("./DeadLetterQueue");

User.hasOne(UserPreference);
UserPreference.belongsTo(User);

User.hasMany(Notification);
Notification.belongsTo(User);

Notification.hasMany(DeliveryLog);
DeliveryLog.belongsTo(Notification);

Notification.hasOne(DeadLetterQueue);
DeadLetterQueue.belongsTo(Notification);

module.exports = {
  User,
  UserPreference,
  Notification,
  NotificationTemplate,
  DeliveryLog,
  DeadLetterQueue
};