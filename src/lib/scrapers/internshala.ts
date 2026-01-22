import * as cheerio from "cheerio";

export interface ScrapedJob {
    title: string;
    company: string;
    location: string;
    type: string;
    salary: string | null;
    description: string | null;
    url: string;
    source: string;
    logo: string | null;
    skills: string[];
    experience: string | null;
    postedAt: Date;
}

// Calculate posted date from relative time string
function parseRelativeTime(relativeTime: string): Date {
    const now = new Date();
    const lowerTime = relativeTime.toLowerCase();

    if (lowerTime.includes("just now") || lowerTime.includes("few seconds")) {
        return now;
    }

    const match = lowerTime.match(/(\d+)\s*(minute|hour|day|week|month)/);
    if (match) {
        const value = parseInt(match[1]);
        const unit = match[2];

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

    // Default to now if can't parse
    return now;
}

export async function scrapeInternshala(): Promise<ScrapedJob[]> {
    const jobs: ScrapedJob[] = [];
    const baseUrl = "https://internshala.com";

    try {
        // Scrape internships
        const categories = [
            "/internships/work-from-home-internships",
            "/internships/internship-in-delhi",
            "/internships/internship-in-bangalore",
            "/internships/internship-in-mumbai",
        ];

        for (const category of categories) {
            try {
                const response = await fetch(`${baseUrl}${category}`, {
                    headers: {
                        "User-Agent":
                            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
                    },
                });

                if (!response.ok) continue;

                const html = await response.text();
                const $ = cheerio.load(html);

                $(".individual_internship, .internship_meta").each((_, element) => {
                    try {
                        const $el = $(element);

                        const title = $el.find(".job-internship-name, h3").first().text().trim();
                        const company = $el.find(".company-name, .link_display_like_text").first().text().trim();
                        const location = $el.find(".locations, .location_link").first().text().trim() || "Remote";
                        const stipend = $el.find(".stipend, .desktop-text").first().text().trim();
                        const duration = $el.find(".duration, .item_body").first().text().trim();
                        const postedText = $el.find(".status-container, .posted").first().text().trim();

                        const relativeUrl = $el.find("a").first().attr("href");
                        const url = relativeUrl?.startsWith("http")
                            ? relativeUrl
                            : `${baseUrl}${relativeUrl}`;

                        // Extract skills
                        const skills: string[] = [];
                        $el.find(".tags span, .profile_on_heading").each((_, skill) => {
                            const skillText = $(skill).text().trim();
                            if (skillText && !skillText.includes("₹")) {
                                skills.push(skillText);
                            }
                        });

                        if (title && company && url) {
                            jobs.push({
                                title,
                                company,
                                location: location || "India",
                                type: "Internship",
                                salary: stipend || null,
                                description: duration ? `Duration: ${duration}` : null,
                                url,
                                source: "internshala",
                                logo: null,
                                skills: skills.slice(0, 5),
                                experience: null,
                                postedAt: parseRelativeTime(postedText),
                            });
                        }
                    } catch (e) {
                        // Skip malformed entries
                    }
                });
            } catch (e) {
                console.error(`Error scraping ${category}:`, e);
            }
        }
    } catch (error) {
        console.error("Internshala scraper error:", error);
    }

    return jobs;
}
