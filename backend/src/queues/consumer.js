const { getChannel } = require("./connection");
const { processNotification } = require("../workers/notificationWorker");

const QUEUE_NAME = "notifications";

async function startConsumer() {
  const channel = getChannel();

  await channel.assertQueue(QUEUE_NAME, {
    durable: true
  });

  console.log("👂 Waiting for messages...");

  channel.consume(QUEUE_NAME, async (msg) => {
  console.log("🔥 Consumer callback triggered");

  if (!msg) {
    console.log("❌ Message is null");
    return;
  }

  try {
    const data = JSON.parse(msg.content.toString());

    console.log("📥 Received:", data);

    await processNotification(data);

    console.log("✅ Processing completed");

    channel.ack(msg);

    console.log("✅ Message acknowledged");

  } catch (error) {
    console.error("❌ Consumer Error:");
    console.error(error);
    channel.nack(msg, false, false);
  }
});

 
  
}

module.exports = {
  startConsumer
};