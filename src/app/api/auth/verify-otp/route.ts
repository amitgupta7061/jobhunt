import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { createToken, setAuthCookie } from "@/lib/auth";

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { email, otp } = body;

        if (!email || !otp) {
            return NextResponse.json(
                { error: "Email and OTP are required" },
                { status: 400 }
            );
        }

        // Find user
        const user = await prisma.user.findUnique({
            where: { email: email.toLowerCase() },
        });

        if (!user) {
            return NextResponse.json(
                { error: "User not found" },
                { status: 404 }
            );
        }

        // Find valid OTP
        const validOtp = await prisma.otp.findFirst({
            where: {
                userId: user.id,
                code: otp,
                used: false,
                expiresAt: {
                    gt: new Date(),
                },
            },
            orderBy: {
                createdAt: "desc",
            },
        });

        if (!validOtp) {
            return NextResponse.json(
                { error: "Invalid or expired OTP" },
                { status: 400 }
            );
        }

        // Mark OTP as used
        await prisma.otp.update({
            where: { id: validOtp.id },
            data: { used: true },
        });

        // Mark user as verified if this is a verification OTP
        if (validOtp.type === "verification" && !user.isVerified) {
            await prisma.user.update({
                where: { id: user.id },
                data: { isVerified: true },
            });
        }

        // Create JWT token
        const token = await createToken(user.id);

        // Set auth cookie
        await setAuthCookie(token);

        // Return user data (without password)
        const { password: _, ...userWithoutPassword } = user;

        return NextResponse.json({
            message: "Verification successful",
            user: { ...userWithoutPassword, isVerified: true },
        });
    } catch (error) {
        console.error("Verify OTP error:", error);
        return NextResponse.json(
            { error: "Something went wrong. Please try again." },
            { status: 500 }
        );
    }
}
