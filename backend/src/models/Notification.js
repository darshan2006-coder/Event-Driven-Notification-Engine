const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const Notification = sequelize.define("Notification", {
  eventType: {
    type: DataTypes.STRING,
    allowNull: false
  },

  channel: {
    type: DataTypes.ENUM(
      "SMS",
      "EMAIL",
      "WHATSAPP",
      "PUSH",
      "IN_APP"
    )
  },

  status: {
    type: DataTypes.ENUM(
      "PENDING",
      "SENT",
      "FAILED",
      "RETRYING"
    ),

    defaultValue: "PENDING"
  },

  retryCount: {
    type: DataTypes.INTEGER,
    defaultValue: 0
  }
});

module.exports = Notification;