const cron = require("node-cron");
const logger = require("../config/logger");
const customerService = require("./customer.service");

/**
 * Initialize automated reminder cron job.
 * Runs every day at 00:00 (Midnight).
 */
const initReminderCron = () => {
  // Cron syntax: 0 0 * * * = at 00:00 every day
  cron.schedule("0 0 * * *", async () => {
    logger.info("[Cron] Running daily automated subscription expiry reminders check...");
    try {
      const result = await customerService.runAutomatedReminders();
      logger.info(`[Cron] Completed automated reminders: ${JSON.stringify(result)}`);
    } catch (error) {
      logger.error(`[Cron] Error running automated reminders: ${error.message || error}`);
    }
  });

  logger.info("[Cron] Scheduled daily reminder job registered (at 00:00 every day).");
};

module.exports = {
  initReminderCron,
};
