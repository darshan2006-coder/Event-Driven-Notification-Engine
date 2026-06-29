const { getChannel } = require("./connection");

const {
  DLX_EXCHANGE,
  ROUTING_KEYS
} = require("./constants");

async function publishDeadLetter(data) {

  const channel = getChannel();

  channel.publish(
    DLX_EXCHANGE,
    ROUTING_KEYS.DEAD_LETTER,
    Buffer.from(JSON.stringify(data)),
    {
      persistent: true
    }
  );

  console.log(
    "☠️ Message moved to dead letter queue"
  );
}

module.exports = {
  publishDeadLetter
};