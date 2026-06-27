const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const UserPreference = sequelize.define("UserPreference", {
  smsEnabled: {
    type: DataTypes.BOOLEAN,
    defaultValue: true
  },

  emailEnabled: {
    type: DataTypes.BOOLEAN,
    defaultValue: true
  },

  pushEnabled: {
    type: DataTypes.BOOLEAN,
    defaultValue: true
  },

  whatsappEnabled: {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  },

  quietHoursStart: {
    type: DataTypes.STRING,
    defaultValue: "22:00"
  },

  quietHoursEnd: {
    type: DataTypes.STRING,
    defaultValue: "07:00"
  },

  dailyLimit: {
    type: DataTypes.INTEGER,
    defaultValue: 10
  },

  dndEnabled: {
  type: DataTypes.BOOLEAN,
  defaultValue: false
}

});

module.exports = UserPreference;