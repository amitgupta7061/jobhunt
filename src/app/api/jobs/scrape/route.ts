import { NextRequest, NextResponse } from "next/server";
import { runAllScrapers, cleanupExpiredJobs } from "@/lib/scrapers";

// Simple auth check - you can add proper admin auth later
const SCRAPE_SECRET = process.env.SCRAPE_SECRET || "internhunt-scrape-2024";

export async function POST(request: NextRequest) {
    try {
        const { searchParams } = new URL(request.url);
        const secret = searchParams.get("secret");

        // Basic protection
        if (secret !== SCRAPE_SECRET) {
            return NextResponse.json(
                { error: "Unauthorized" },
                { status: 401 }
            );
        }

        console.log("🔄 Manual scrape triggered");

        // Run scrapers
        const result = await runAllScrapers();

        return NextResponse.json({
            message: "Scraping completed",
            ...result,
        });
    } catch (error) {
        console.error("Scrape API error:", error);
        return NextResponse.json(
            { error: "Scraping failed" },
            { status: 500 }
        );
    }
}

// Cleanup endpoint
export async function DELETE(request: NextRequest) {
    try {
        const { searchParams } = new URL(request.url);
        const secret = searchParams.get("secret");

        if (secret !== SCRAPE_SECRET) {
            return NextResponse.json(
                { error: "Unauthorized" },
                { status: 401 }
            );
        }

        const deleted = await cleanupExpiredJobs();

        return NextResponse.json({
            message: "Cleanup completed",
            deleted,
        });
    } catch (error) {
        console.error("Cleanup API error:", error);
        return NextResponse.json(
            { error: "Cleanup failed" },
            { status: 500 }
        );
    }
}
