const { connectRabbitMQ } = require("../queues/connection");
const { startConsumer } = require("../queues/consumer");

async function main() {
  await connectRabbitMQ();

  await startConsumer();
}

main();