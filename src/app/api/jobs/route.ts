import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET(request: NextRequest) {
    try {
        const { searchParams } = new URL(request.url);

        // Get filter parameters
        const search = searchParams.get("search") || "";
        const type = searchParams.get("type") || "";
        const location = searchParams.get("location") || "";
        const source = searchParams.get("source") || "";
        const page = parseInt(searchParams.get("page") || "1");
        const limit = parseInt(searchParams.get("limit") || "20");

        // Build where clause
        const where: any = {
            // Only show jobs from last 24 hours
            postedAt: {
                gte: new Date(Date.now() - 24 * 60 * 60 * 1000),
            },
            // Only show non-expired jobs
            expiresAt: {
                gt: new Date(),
            },
        };

        // Search filter
        if (search) {
            where.OR = [
                { title: { contains: search, mode: "insensitive" } },
                { company: { contains: search, mode: "insensitive" } },
                { skills: { hasSome: [search] } },
            ];
        }

        // Type filter (can be comma-separated)
        if (type) {
            const types = type.split(",").map((t) => t.trim());
            where.type = { in: types };
        }

        // Location filter
        if (location) {
            where.location = { contains: location, mode: "insensitive" };
        }

        // Source filter
        if (source) {
            const sources = source.split(",").map((s) => s.trim());
            where.source = { in: sources };
        }

        // Get total count for pagination
        const total = await prisma.job.count({ where });

        // Get jobs with pagination
        const jobs = await prisma.job.findMany({
            where,
            orderBy: { postedAt: "desc" },
            skip: (page - 1) * limit,
            take: limit,
        });

        return NextResponse.json({
            jobs,
            pagination: {
                page,
                limit,
                total,
                totalPages: Math.ceil(total / limit),
            },
        });
    } catch (error) {
        console.error("Get jobs error:", error);
        return NextResponse.json(
            { error: "Failed to fetch jobs" },
            { status: 500 }
        );
    }
}
