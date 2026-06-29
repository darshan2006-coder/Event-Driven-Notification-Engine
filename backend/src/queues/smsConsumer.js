const { getChannel } = require("./connection");

const {
  EXCHANGE_NAME,
  QUEUES,
  ROUTING_KEYS
} = require("./constants");

const {
  processNotification
} = require("../workers/notificationWorker");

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

      try {

        const data =
          JSON.parse(msg.content.toString());

        console.log("📩 SMS Received:", data);

        await processNotification(data);

        channel.ack(msg);

      } catch (error) {

        console.error(error);

        channel.nack(
          msg,
          false,
          false
        );
      }
    }
  );
}

module.exports = {
  startSMSConsumer
};