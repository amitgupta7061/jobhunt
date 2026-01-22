import cron from "node-cron";
import { runAllScrapers, cleanupExpiredJobs } from "./scrapers";

export function initCronJobs() {
    console.log("⏰ Initializing cron jobs...");

    // Run scraper every 6 hours
    // At minute 0 past hour 0, 6, 12, and 18
    cron.schedule("0 0,6,12,18 * * *", async () => {
        console.log("⏰ Running scheduled scrape job...");
        try {
            await runAllScrapers();
        } catch (error) {
            console.error("Scheduled scrape failed:", error);
        }
    });

    // Run cleanup every hour
    cron.schedule("0 * * * *", async () => {
        console.log("⏰ Running scheduled cleanup job...");
        try {
            await cleanupExpiredJobs();
        } catch (error) {
            console.error("Scheduled cleanup failed:", error);
        }
    });

    console.log("✅ Cron jobs scheduled");
}
