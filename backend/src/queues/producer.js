const { getChannel } = require("./connection");

const {
  EXCHANGE_NAME,
  ROUTING_KEYS
} = require("./constants");

async function publishNotification(data) {

  const channel = getChannel();

  // IMPORTANT: Ensure exchange exists
  await channel.assertExchange(
    EXCHANGE_NAME,
    "direct",
    {
      durable: true
    }
  );

  const routingKey = ROUTING_KEYS[data.channel];

  console.log("Routing key:", routingKey);
  console.log("Exchange:", EXCHANGE_NAME);
  console.log("Payload:", data);

  const result = channel.publish(
    EXCHANGE_NAME,
    routingKey,
    Buffer.from(JSON.stringify(data)),
    {
      persistent: true
    }
  );

  console.log("Publish result:", result);

  console.log(`📤 Published to ${routingKey}`);
}

module.exports = {
  publishNotification
};