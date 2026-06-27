const moment = require("moment-timezone");

function isQuietHours(start, end, timezone = "Asia/Kolkata") {
  const now = moment().tz(timezone);
  const current = now.format("HH:mm");

  // Handles ranges like 22:00 -> 07:00
  return current >= start || current <= end;
}

module.exports = isQuietHours;