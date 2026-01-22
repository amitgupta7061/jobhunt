import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getCurrentUserId, removeAuthCookie } from "@/lib/auth";

// GET /api/auth/me - Get current user
export async function GET() {
    try {
        const userId = await getCurrentUserId();

        if (!userId) {
            return NextResponse.json(
                { error: "Not authenticated" },
                { status: 401 }
            );
        }

        const user = await prisma.user.findUnique({
            where: { id: userId },
            select: {
                id: true,
                email: true,
                name: true,
                avatar: true,
                bio: true,
                location: true,
                phone: true,
                github: true,
                linkedin: true,
                portfolio: true,
                leetcode: true,
                codeforces: true,
                isVerified: true,
                createdAt: true,
            },
        });

        if (!user) {
            await removeAuthCookie();
            return NextResponse.json(
                { error: "User not found" },
                { status: 404 }
            );
        }

        return NextResponse.json({ user });
    } catch (error) {
        console.error("Get user error:", error);
        return NextResponse.json(
            { error: "Something went wrong" },
            { status: 500 }
        );
    }
}
