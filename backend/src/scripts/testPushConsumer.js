const { connectRabbitMQ } = require("../queues/connection");

const {
  startPushConsumer
} = require("../queues/pushConsumer");

async function main() {

  await connectRabbitMQ();

  await startPushConsumer();
}

main();