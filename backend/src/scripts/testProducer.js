const { connectRabbitMQ } = require("../queues/connection");
const { publishNotification } = require("../queues/producer");

async function main() {

  await connectRabbitMQ();

  await publishNotification({
    eventType: "TRANSACTION_DEBIT",
    userId: "a232756f-d6f7-4f25-995e-eba1c664a210",
    amount: 500,
    channel: "SMS"
  });

}

main();