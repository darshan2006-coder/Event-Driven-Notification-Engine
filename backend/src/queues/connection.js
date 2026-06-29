const amqp = require("amqplib");
const { EXCHANGE_NAME } = require("./constants");

const RABBITMQ_URL = "amqp://localhost";

let connection;
let channel;

async function connectRabbitMQ() {
  connection = await amqp.connect(RABBITMQ_URL);

  channel = await connection.createChannel();

  await channel.assertExchange(
    EXCHANGE_NAME,
    "direct",
    {
      durable: true
    }
  );

  console.log("🐇 RabbitMQ Connected");

  return channel;
}

function getChannel() {
  return channel;
}

module.exports = {
  connectRabbitMQ,
  getChannel
};