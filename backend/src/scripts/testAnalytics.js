require("dotenv").config();

const sequelize = require("../config/db");
const { getNotificationStats } =
  require("../services/analyticsService");

async function main() {

  await sequelize.authenticate();

  const stats = await getNotificationStats();

  console.log("📊 Notification Analytics");
  console.table(stats);

  process.exit();
}

main();