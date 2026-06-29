const { getChannel } = require("./connection");
const {
  EXCHANGE_NAME,
  QUEUES,
  ROUTING_KEYS
} = require("./constants");

async function startPushConsumer() {
  const channel = getChannel();

  await channel.assertQueue(QUEUES.PUSH, {
    durable: true
  });

  await channel.bindQueue(
    QUEUES.PUSH,
    EXCHANGE_NAME,
    ROUTING_KEYS.PUSH
  );

  console.log("📱 Push Worker started");

  channel.consume(QUEUES.PUSH, (msg) => {
    if (!msg) return;

    const data = JSON.parse(msg.content.toString());

    console.log("📱 PUSH RECEIVED:", data);

    channel.ack(msg);
  });
}

module.exports = {
  startPushConsumer
};