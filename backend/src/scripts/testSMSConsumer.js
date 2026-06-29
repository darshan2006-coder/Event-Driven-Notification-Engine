const {
  connectRabbitMQ
} = require("../queues/connection");

const {
  startSMSConsumer
} = require("../queues/smsConsumer");

async function main() {

  await connectRabbitMQ();

  await startSMSConsumer();
}

main();