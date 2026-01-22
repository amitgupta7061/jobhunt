import * as cheerio from "cheerio";
import type { ScrapedJob } from "./internshala";

function parseRelativeTime(relativeTime: string): Date {
    const now = new Date();
    const lowerTime = relativeTime.toLowerCase();

    if (lowerTime.includes("just") || lowerTime.includes("today")) {
        return now;
    }

    const match = lowerTime.match(/(\d+)\s*(minute|hour|day|week|month)/i);
    if (match) {
        const value = parseInt(match[1]);
        const unit = match[2].toLowerCase();

        switch (unit) {
            case "minute":
                return new Date(now.getTime() - value * 60 * 1000);
            case "hour":
                return new Date(now.getTime() - value * 60 * 60 * 1000);
            case "day":
                return new Date(now.getTime() - value * 24 * 60 * 60 * 1000);
            case "week":
                return new Date(now.getTime() - value * 7 * 24 * 60 * 60 * 1000);
            case "month":
                return new Date(now.getTime() - value * 30 * 24 * 60 * 60 * 1000);
        }
    }

    return now;
}

export async function scrapeIndeed(): Promise<ScrapedJob[]> {
    const jobs: ScrapedJob[] = [];
    const baseUrl = "https://in.indeed.com";

    try {
        const searchQueries = [
            "software+developer",
            "frontend+developer",
            "backend+developer",
            "full+stack",
            "react",
            "node.js",
        ];

        for (const query of searchQueries) {
            try {
                const url = `${baseUrl}/jobs?q=${query}&l=India&fromage=1`; // fromage=1 means last 24 hours

                const response = await fetch(url, {
                    headers: {
                        "User-Agent":
                            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
                        Accept:
                            "text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8",
                        "Accept-Language": "en-US,en;q=0.5",
                    },
                });

                if (!response.ok) continue;

                const html = await response.text();
                const $ = cheerio.load(html);

                $(".job_seen_beacon, .jobsearch-ResultsList > li").each((_, element) => {
                    try {
                        const $el = $(element);

                        const title = $el.find(".jobTitle span, h2 span").first().text().trim();
                        const company = $el
                            .find(".companyName, [data-testid='company-name']")
                            .first()
                            .text()
                            .trim();
                        const location = $el
                            .find(".companyLocation, [data-testid='text-location']")
                            .first()
                            .text()
                            .trim();
                        const salary = $el.find(".salary-snippet, .metadata").first().text().trim();
                        const postedText = $el.find(".date, .new").first().text().trim();

                        const jobLink = $el.find("a[data-jk], .jobTitle a").first();
                        const jobId = jobLink.attr("data-jk") || jobLink.attr("href")?.split("jk=")[1]?.split("&")[0];
                        const url = jobId ? `${baseUrl}/viewjob?jk=${jobId}` : null;

                        // Determine job type
                        let type = "Full-time";
                        const metadataText = $el.text().toLowerCase();
                        if (metadataText.includes("part-time")) type = "Part-time";
                        if (metadataText.includes("contract")) type = "Contract";
                        if (metadataText.includes("intern")) type = "Internship";
                        if (metadataText.includes("remote")) type = "Remote";

                        if (title && company && url) {
                            jobs.push({
                                title,
                                company,
                                location: location || "India",
                                type,
                                salary: salary || null,
                                description: null,
                                url,
                                source: "indeed",
                                logo: null,
                                skills: [], // Indeed doesn't show skills in list view
                                experience: null,
                                postedAt: parseRelativeTime(postedText),
                            });
                        }
                    } catch (e) {
                        // Skip malformed entries
                    }
                });
            } catch (e) {
                console.error(`Error scraping Indeed for ${query}:`, e);
            }
        }
    } catch (error) {
        console.error("Indeed scraper error:", error);
    }

    // Remove duplicates based on URL
    const uniqueJobs = jobs.filter(
        (job, index, self) => index === self.findIndex((j) => j.url === job.url)
    );

    return uniqueJobs;
}
