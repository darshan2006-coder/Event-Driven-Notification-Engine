const {
  executeWithRetry
} = require("../services/retryService");

let counter = 0;

async function fakeSMSService() {

  counter++;

  if (counter < 3) {
    throw new Error("SMS Gateway Down");
  }

  return "SMS Delivered";
}

executeWithRetry(fakeSMSService)
  .then(console.log)
  .catch(console.error);