require("dotenv").config();

const { connectRabbitMQ } = require("../queues/connection");
const {
  EXCHANGE_NAME,
  RETRY_EXCHANGE,
  DLX_EXCHANGE,
  QUEUES,
  ROUTING_KEYS
} = require("../queues/constants");

const { getChannel } = require("../queues/connection");

async function main() {

  await connectRabbitMQ();

  const channel = getChannel();

  // Exchanges
  await channel.assertExchange(
    EXCHANGE_NAME,
    "direct",
    { durable: true }
  );

  await channel.assertExchange(
    RETRY_EXCHANGE,
    "direct",
    { durable: true }
  );

  await channel.assertExchange(
    DLX_EXCHANGE,
    "direct",
    { durable: true }
  );

  // Retry Queue
  await channel.assertQueue(
    QUEUES.RETRY,
    {
      durable: true,

      messageTtl: 5000,

      deadLetterExchange: EXCHANGE_NAME,

      deadLetterRoutingKey: ROUTING_KEYS.SMS
    }
  );

  // Dead Letter Queue
  await channel.assertQueue(
    QUEUES.DEAD_LETTER,
    {
      durable: true
    }
  );

  // Bindings
  await channel.bindQueue(
    QUEUES.RETRY,
    RETRY_EXCHANGE,
    ROUTING_KEYS.RETRY
  );

  await channel.bindQueue(
    QUEUES.DEAD_LETTER,
    DLX_EXCHANGE,
    ROUTING_KEYS.DEAD_LETTER
  );

  console.log("✅ Retry queue created");
  console.log("✅ Dead letter queue created");

  process.exit(0);
}

main();