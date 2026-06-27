const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const DeadLetterQueue = sequelize.define("DeadLetterQueue", {
  reason: {
    type: DataTypes.TEXT,
    allowNull: false
  },

  retryAttempts: {
    type: DataTypes.INTEGER,
    defaultValue: 3
  },

  resolved: {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  }
});

module.exports = DeadLetterQueue;