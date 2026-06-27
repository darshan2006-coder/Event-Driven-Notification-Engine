async function executeWithRetry(task, maxRetries = 3) {

  let attempts = 0;

  while (attempts < maxRetries) {
    try {

      return await task();

    } catch (error) {

      attempts++;

      console.log(
        `⚠️ Retry ${attempts}/${maxRetries}`
      );

      if (attempts === maxRetries) {
        throw error;
      }
    }
  }
}

module.exports = {
  executeWithRetry
};