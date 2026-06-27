const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const User = sequelize.define("User", {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },

  fullName: {
    type: DataTypes.STRING,
    allowNull: false
  },

  email: {
    type: DataTypes.STRING,
    unique: true
  },

  phone: {
    type: DataTypes.STRING,
    unique: true
  },

  language: {
    type: DataTypes.STRING,
    defaultValue: "en"
  },

  timezone: {
    type: DataTypes.STRING,
    defaultValue: "Asia/Kolkata"
  }
});

module.exports = User;