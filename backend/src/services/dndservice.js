function canSendUnderDND(eventType, dndEnabled) {

  const allowedEvents = [
    "TRANSACTION_DEBIT",
    "TRANSACTION_CREDIT",
    "MARGIN_CALL",
    "REGULATORY_NOTICE",
    "PRICE_ALERT"
  ];

  // User has not enabled DND
  if (!dndEnabled) {
    return true;
  }

  // Only important transactional notifications allowed
  return allowedEvents.includes(eventType);
}

module.exports = {
  canSendUnderDND
};