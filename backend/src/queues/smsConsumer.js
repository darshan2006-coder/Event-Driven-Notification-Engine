const { getChannel } = require("./connection");

const {
  EXCHANGE_NAME,
  QUEUES,
  ROUTING_KEYS
} = require("./constants");

const {
  processNotification
} = require("../workers/notificationWorker");

const {
  publishRetry
} = require("./retryPublisher");

const {
  publishDeadLetter
} = require("./deadLetterPublisher");

async function startSMSConsumer() {

  const channel = getChannel();

  await channel.assertQueue(
    QUEUES.SMS,
    {
      durable: true
    }
  );

  await channel.bindQueue(
    QUEUES.SMS,
    EXCHANGE_NAME,
    ROUTING_KEYS.SMS
  );

  channel.prefetch(5);

  console.log("📱 SMS Worker started");

  channel.consume(
    QUEUES.SMS,
    async (msg) => {

      if (!msg) return;

      const data =
        JSON.parse(msg.content.toString());

      data.retryCount =
        data.retryCount || 0;

      try {

        console.log("📩 SMS Received:", data);

        // TEMPORARY TEST
        // Force failure when amount > 1000
        // if (data.amount > 1000) {
        //   throw new Error(
        //     "Simulated SMS provider failure"
        //   );
        // }

        await processNotification(data);

        channel.ack(msg);

        console.log("✅ SMS processed successfully");

      } catch (error) {

        console.error(
          "❌ SMS Error:",
          error.message
        );

        data.retryCount++;

        if (data.retryCount <= 3) {

          await publishRetry(data);

          console.log(
            `🔁 Retry ${data.retryCount}/3`
          );

        } else {

          await publishDeadLetter(data);

          console.log(
            "☠️ Moved to Dead Letter Queue"
          );
        }

        channel.ack(msg);
      }
    }
  );
}

module.exports = {
  startSMSConsumer
};