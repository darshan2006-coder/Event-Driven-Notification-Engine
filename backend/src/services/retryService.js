async function executeWithRetry(task, maxRetries = 3) {

  let attempt = 1;

  while (attempt <= maxRetries) {

    try {
      return await task();

    } catch (error) {

      console.log(
        `⚠️ Attempt ${attempt}/${maxRetries} failed`
      );

      if (attempt === maxRetries) {
        throw error;
      }

      attempt++;

      // Wait 2 seconds before retrying
      await new Promise(resolve =>
        setTimeout(resolve, 2000)
      );
    }
  }
}

module.exports = {
  executeWithRetry
};