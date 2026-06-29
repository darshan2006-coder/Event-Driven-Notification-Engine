const { connectRabbitMQ } = require("../queues/connection");
const { publishNotification } = require("../queues/producer");

async function main() {
  await connectRabbitMQ();

  await publishNotification({
    eventType: "NEW_LOGIN",
    channel: "PUSH"
  });
}

main();