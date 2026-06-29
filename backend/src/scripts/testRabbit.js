const { connectRabbitMQ } = require("../queues/connection");

async function main() {
  await connectRabbitMQ();

  process.exit(0);
}

main();