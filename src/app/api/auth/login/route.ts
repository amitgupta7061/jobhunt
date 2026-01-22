import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { verifyPassword, generateOtp, getOtpExpiry } from "@/lib/auth";
import { sendOtpEmail } from "@/lib/email";

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { email, password } = body;

        // Validate required fields
        if (!email || !password) {
            return NextResponse.json(
                { error: "Email and password are required" },
                { status: 400 }
            );
        }

        // Find user
        const user = await prisma.user.findUnique({
            where: { email: email.toLowerCase() },
        });

        if (!user) {
            return NextResponse.json(
                { error: "Invalid email or password" },
                { status: 401 }
            );
        }

        // Verify password
        const isValidPassword = await verifyPassword(password, user.password);
        if (!isValidPassword) {
            return NextResponse.json(
                { error: "Invalid email or password" },
                { status: 401 }
            );
        }

        // Check if user is verified
        if (!user.isVerified) {
            // Generate new verification OTP
            const otp = generateOtp();
            await prisma.otp.create({
                data: {
                    code: otp,
                    userId: user.id,
                    type: "verification",
                    expiresAt: getOtpExpiry(),
                },
            });

            try {
                await sendOtpEmail(email, otp, "verification");
            } catch (emailError) {
                console.error("Failed to send OTP email:", emailError);
            }

            return NextResponse.json(
                {
                    error: "Please verify your email first",
                    requiresVerification: true,
                    userId: user.id,
                    email: user.email,
                },
                { status: 403 }
            );
        }

        // Generate login OTP for 2FA
        const otp = generateOtp();
        await prisma.otp.create({
            data: {
                code: otp,
                userId: user.id,
                type: "login",
                expiresAt: getOtpExpiry(),
            },
        });

        // Send OTP email
        try {
            await sendOtpEmail(email, otp, "login");
        } catch (emailError) {
            console.error("Failed to send OTP email:", emailError);
            return NextResponse.json(
                { error: "Failed to send verification code. Please try again." },
                { status: 500 }
            );
        }

        return NextResponse.json({
            message: "Verification code sent to your email",
            userId: user.id,
            email: user.email,
            requiresOtp: true,
        });
    } catch (error) {
        console.error("Login error:", error);
        return NextResponse.json(
            { error: "Something went wrong. Please try again." },
            { status: 500 }
        );
    }
}
