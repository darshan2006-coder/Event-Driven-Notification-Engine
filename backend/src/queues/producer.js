const { getChannel } = require("./connection");

const QUEUE_NAME = "notifications";

async function publishNotification(data) {
  const channel = getChannel();

  console.log("Producer channel exists:", !!channel);

  await channel.assertQueue(QUEUE_NAME, {
    durable: true
  });

  const result = channel.sendToQueue(
    QUEUE_NAME,
    Buffer.from(JSON.stringify(data)),
    {
      persistent: true
    }
  );

  console.log("sendToQueue result:", result);

  console.log("📤 Event published:", data.eventType);
}

module.exports = {
  publishNotification
};