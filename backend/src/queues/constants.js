const EXCHANGE_NAME = "transaction_exchange";
const RETRY_EXCHANGE = "retry_exchange";
const DLX_EXCHANGE = "dead_letter_exchange";

const QUEUES = {
  SMS: "sms_queue",
  EMAIL: "email_queue",
  PUSH: "push_queue",
  RETRY: "retry_queue",
  DEAD_LETTER: "dead_letter_queue"
};

const ROUTING_KEYS = {
  SMS: "notification.sms",
  EMAIL: "notification.email",
  PUSH: "notification.push",
  RETRY: "notification.retry",
  DEAD_LETTER: "notification.dead"
};

module.exports = {
  EXCHANGE_NAME,
  RETRY_EXCHANGE,
  DLX_EXCHANGE,
  QUEUES,
  ROUTING_KEYS
};