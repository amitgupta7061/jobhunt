import prisma from "@/lib/prisma";
import { scrapeInternshala, type ScrapedJob } from "./internshala";
import { scrapeIndeed } from "./indeed";

// Add 2 days to current time for expiry
function getExpiryDate(): Date {
    return new Date(Date.now() + 2 * 24 * 60 * 60 * 1000);
}

// Check if job was posted in last 24 hours
function isRecent(postedAt: Date): boolean {
    const oneDayAgo = new Date(Date.now() - 24 * 60 * 60 * 1000);
    return postedAt >= oneDayAgo;
}

export async function runAllScrapers(): Promise<{
    added: number;
    skipped: number;
    errors: number;
}> {
    console.log("🚀 Starting job scraping...");

    let added = 0;
    let skipped = 0;
    let errors = 0;

    try {
        // Run all scrapers in parallel
        const [internshalaJobs, indeedJobs] = await Promise.all([
            scrapeInternshala().catch((e) => {
                console.error("Internshala scraper failed:", e);
                return [] as ScrapedJob[];
            }),
            scrapeIndeed().catch((e) => {
                console.error("Indeed scraper failed:", e);
                return [] as ScrapedJob[];
            }),
        ]);

        const allJobs = [...internshalaJobs, ...indeedJobs];
        console.log(`📦 Found ${allJobs.length} total jobs`);

        // Filter to only recent jobs
        const recentJobs = allJobs.filter((job) => isRecent(job.postedAt));
        console.log(`⏰ ${recentJobs.length} jobs from last 24 hours`);

        // Insert jobs into database
        for (const job of recentJobs) {
            try {
                await prisma.job.upsert({
                    where: { url: job.url },
                    update: {
                        title: job.title,
                        company: job.company,
                        location: job.location,
                        type: job.type,
                        salary: job.salary,
                        description: job.description,
                        logo: job.logo,
                        skills: job.skills,
                        experience: job.experience,
                        postedAt: job.postedAt,
                        scrapedAt: new Date(),
                        expiresAt: getExpiryDate(),
                    },
                    create: {
                        title: job.title,
                        company: job.company,
                        location: job.location,
                        type: job.type,
                        salary: job.salary,
                        description: job.description,
                        url: job.url,
                        source: job.source,
                        logo: job.logo,
                        skills: job.skills,
                        experience: job.experience,
                        postedAt: job.postedAt,
                        expiresAt: getExpiryDate(),
                    },
                });
                added++;
            } catch (e: any) {
                if (e?.code === "P2002") {
                    // Unique constraint violation - job already exists
                    skipped++;
                } else {
                    errors++;
                    console.error(`Error saving job ${job.url}:`, e);
                }
            }
        }

        console.log(`✅ Scraping complete: ${added} added, ${skipped} skipped, ${errors} errors`);
    } catch (error) {
        console.error("Scraper runner error:", error);
        errors++;
    }

    return { added, skipped, errors };
}

export async function cleanupExpiredJobs(): Promise<number> {
    console.log("🧹 Cleaning up expired jobs...");

    try {
        const result = await prisma.job.deleteMany({
            where: {
                expiresAt: {
                    lt: new Date(),
                },
            },
        });

        console.log(`🗑️ Deleted ${result.count} expired jobs`);
        return result.count;
    } catch (error) {
        console.error("Cleanup error:", error);
        return 0;
    }
}
