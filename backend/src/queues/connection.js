const amqp = require("amqplib");

const RABBITMQ_URL = "amqp://localhost";

let connection;
let channel;

async function connectRabbitMQ() {
  connection = await amqp.connect(RABBITMQ_URL);

  channel = await connection.createChannel();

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