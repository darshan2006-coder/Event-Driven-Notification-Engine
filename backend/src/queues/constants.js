const EXCHANGE_NAME = "transaction_exchange";

const QUEUES = {
  SMS: "sms_queue",
  EMAIL: "email_queue",
  PUSH: "push_queue"
};

const ROUTING_KEYS = {
  SMS: "notification.sms",
  EMAIL: "notification.email",
  PUSH: "notification.push"
};

module.exports = {
  EXCHANGE_NAME,
  QUEUES,
  ROUTING_KEYS
};