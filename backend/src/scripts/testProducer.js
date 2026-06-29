const { connectRabbitMQ } = require("../queues/connection");
const { publishNotification } = require("../queues/producer");

async function main() {

  await connectRabbitMQ();

  await publishNotification({
    eventType: "TRANSACTION_DEBIT",
    userId: "3c92ee82-81f9-45a1-b1c0-e8863c04731e",
    amount: 5000,
    channel: "SMS"
  });

  
}

main();