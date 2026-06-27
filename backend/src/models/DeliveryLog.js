const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const DeliveryLog = sequelize.define("DeliveryLog", {
  provider: {
    type: DataTypes.STRING
  },

  status: {
    type: DataTypes.ENUM(
      "SUCCESS",
      "FAILED",
      "PENDING"
    ),
    defaultValue: "PENDING"
  },

  errorMessage: {
    type: DataTypes.TEXT
  }
});

module.exports = DeliveryLog;