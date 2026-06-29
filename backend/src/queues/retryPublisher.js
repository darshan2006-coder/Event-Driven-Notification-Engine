const { getChannel } = require("./connection");

const {
  RETRY_EXCHANGE,
  ROUTING_KEYS
} = require("./constants");

async function publishRetry(data) {

  const channel = getChannel();

  channel.publish(
    RETRY_EXCHANGE,
    ROUTING_KEYS.RETRY,
    Buffer.from(JSON.stringify(data)),
    {
      persistent: true
    }
  );

  console.log(
    `🔁 Sent to retry queue (attempt ${data.retryCount})`
  );
}

module.exports = {
  publishRetry
};