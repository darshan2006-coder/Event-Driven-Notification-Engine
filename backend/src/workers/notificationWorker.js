const { sendTransactionDebit } = require("../services/notificationService");

async function processNotification(message) {
  console.log("⚡ Worker received:", message);

  const { eventType, userId, amount } = message;

  switch (eventType) {
    case "TRANSACTION_DEBIT":
      console.log("💳 Processing debit notification");

      await sendTransactionDebit(userId, amount);

      break;

    default:
      console.log("❌ Unknown event type:", eventType);
  }
}

module.exports = {
  processNotification
};