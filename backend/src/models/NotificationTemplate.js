const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const NotificationTemplate = sequelize.define("NotificationTemplate", {
  eventType: {
    type: DataTypes.STRING,
    allowNull: false
  },

  language: {
    type: DataTypes.STRING,
    defaultValue: "en"
  },

  subject: {
    type: DataTypes.STRING
  },

  body: {
    type: DataTypes.TEXT,
    allowNull: false
  }
});

module.exports = NotificationTemplate;