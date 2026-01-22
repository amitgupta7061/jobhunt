import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { generateOtp, getOtpExpiry } from "@/lib/auth";
import { sendOtpEmail } from "@/lib/email";

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { email, type = "verification" } = body;

        if (!email) {
            return NextResponse.json(
                { error: "Email is required" },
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

        // Invalidate previous OTPs
        await prisma.otp.updateMany({
            where: {
                userId: user.id,
                type,
                used: false,
            },
            data: { used: true },
        });

        // Generate new OTP
        const otp = generateOtp();
        await prisma.otp.create({
            data: {
                code: otp,
                userId: user.id,
                type,
                expiresAt: getOtpExpiry(),
            },
        });

        // Send OTP email
        try {
            await sendOtpEmail(email, otp, type as "verification" | "login");
        } catch (emailError) {
            console.error("Failed to send OTP email:", emailError);
            return NextResponse.json(
                { error: "Failed to send verification code. Please try again." },
                { status: 500 }
            );
        }

        return NextResponse.json({
            message: "Verification code sent successfully",
        });
    } catch (error) {
        console.error("Resend OTP error:", error);
        return NextResponse.json(
            { error: "Something went wrong. Please try again." },
            { status: 500 }
        );
    }
}
