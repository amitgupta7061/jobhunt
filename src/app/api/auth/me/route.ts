import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getCurrentUserId } from "@/lib/auth";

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

// PUT /api/auth/me - Update current user profile
export async function PUT(request: NextRequest) {
    try {
        const userId = await getCurrentUserId();

        if (!userId) {
            return NextResponse.json(
                { error: "Not authenticated" },
                { status: 401 }
            );
        }

        const body = await request.json();
        const { name, bio, location, phone, github, linkedin, portfolio, leetcode, codeforces } = body;

        // Validate name if provided
        if (name !== undefined && (!name || name.trim().length === 0)) {
            return NextResponse.json(
                { error: "Name cannot be empty" },
                { status: 400 }
            );
        }

        const updatedUser = await prisma.user.update({
            where: { id: userId },
            data: {
                ...(name !== undefined && { name: name.trim() }),
                ...(bio !== undefined && { bio: bio || null }),
                ...(location !== undefined && { location: location || null }),
                ...(phone !== undefined && { phone: phone || null }),
                ...(github !== undefined && { github: github || null }),
                ...(linkedin !== undefined && { linkedin: linkedin || null }),
                ...(portfolio !== undefined && { portfolio: portfolio || null }),
                ...(leetcode !== undefined && { leetcode: leetcode || null }),
                ...(codeforces !== undefined && { codeforces: codeforces || null }),
            },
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

        return NextResponse.json({
            message: "Profile updated successfully",
            user: updatedUser,
        });
    } catch (error) {
        console.error("Update user error:", error);
        return NextResponse.json(
            { error: "Something went wrong" },
            { status: 500 }
        );
    }
}
