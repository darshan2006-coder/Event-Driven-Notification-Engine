const { getChannel } = require("./connection");

const {
  EXCHANGE_NAME,
  QUEUES,
  ROUTING_KEYS
} = require("./constants");

async function startEmailConsumer() {
  const channel = getChannel();

  // Ensure exchange exists
  await channel.assertExchange(
    EXCHANGE_NAME,
    "direct",
    {
      durable: true
    }
  );

  // Ensure queue exists
  await channel.assertQueue(
    QUEUES.EMAIL,
    {
      durable: true
    }
  );

  // Bind queue to routing key
  await channel.bindQueue(
    QUEUES.EMAIL,
    EXCHANGE_NAME,
    ROUTING_KEYS.EMAIL
  );

  console.log(
    `🔗 Bound ${QUEUES.EMAIL} to ${ROUTING_KEYS.EMAIL}`
  );

  console.log("📧 Email Worker started");

  channel.consume(
    QUEUES.EMAIL,
    (msg) => {
      console.log("🔥 EMAIL CALLBACK TRIGGERED");

      if (!msg) {
        console.log("❌ Message is null");
        return;
      }

      const data = JSON.parse(
        msg.content.toString()
      );

      console.log("📧 EMAIL RECEIVED:", data);

      channel.ack(msg);

      console.log("✅ Email acknowledged");
    }
  );
}

module.exports = {
  startEmailConsumer
};