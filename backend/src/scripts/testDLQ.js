require("dotenv").config();

const sequelize = require("../config/db");
const { moveToDeadLetter } = require("../services/deadLetterService");

async function main() {

  await sequelize.authenticate();

  // Use an existing notification ID
  await moveToDeadLetter(
    9,
    "SMS Gateway permanently unavailable"
  );

  process.exit();
}

main();