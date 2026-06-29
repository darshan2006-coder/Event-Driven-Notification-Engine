const { connectRabbitMQ } = require("../queues/connection");

const {
  startEmailConsumer
} = require("../queues/emailConsumer");

async function main() {

  await connectRabbitMQ();

  await startEmailConsumer();
}

main();