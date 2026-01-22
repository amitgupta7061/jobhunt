import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { hashPassword, generateOtp, getOtpExpiry } from "@/lib/auth";
import { sendOtpEmail } from "@/lib/email";

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const {
            email,
            password,
            name,
            phone,
            github,
            linkedin,
            portfolio,
            leetcode,
            codeforces,
        } = body;

        // Validate required fields
        if (!email || !password || !name) {
            return NextResponse.json(
                { error: "Email, password, and name are required" },
                { status: 400 }
            );
        }

        // Check if user already exists
        const existingUser = await prisma.user.findUnique({
            where: { email: email.toLowerCase() },
        });

        if (existingUser) {
            return NextResponse.json(
                { error: "An account with this email already exists" },
                { status: 409 }
            );
        }

        // Hash password
        const hashedPassword = await hashPassword(password);

        // Create user
        const user = await prisma.user.create({
            data: {
                email: email.toLowerCase(),
                password: hashedPassword,
                name,
                phone: phone || null,
                github: github || null,
                linkedin: linkedin || null,
                portfolio: portfolio || null,
                leetcode: leetcode || null,
                codeforces: codeforces || null,
                isVerified: false,
            },
        });

        // Generate OTP
        const otp = generateOtp();
        await prisma.otp.create({
            data: {
                code: otp,
                userId: user.id,
                type: "verification",
                expiresAt: getOtpExpiry(),
            },
        });

        // Send OTP email
        try {
            await sendOtpEmail(email, otp, "verification");
        } catch (emailError) {
            console.error("Failed to send OTP email:", emailError);
            // Continue even if email fails - user can request resend
        }

        return NextResponse.json(
            {
                message: "Account created successfully. Please verify your email.",
                userId: user.id,
                email: user.email,
            },
            { status: 201 }
        );
    } catch (error) {
        console.error("Signup error:", error);
        return NextResponse.json(
            { error: "Something went wrong. Please try again." },
            { status: 500 }
        );
    }
}
