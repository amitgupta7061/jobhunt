import bcrypt from "bcryptjs";
import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";

const JWT_SECRET = new TextEncoder().encode(
    process.env.JWT_SECRET || "fallback-secret-change-this"
);

// Password hashing
export async function hashPassword(password: string): Promise<string> {
    return bcrypt.hash(password, 12);
}

export async function verifyPassword(
    password: string,
    hashedPassword: string
): Promise<boolean> {
    return bcrypt.compare(password, hashedPassword);
}

// OTP generation
export function generateOtp(): string {
    return Math.floor(100000 + Math.random() * 900000).toString();
}

// OTP expiry (10 minutes)
export function getOtpExpiry(): Date {
    return new Date(Date.now() + 10 * 60 * 1000);
}

// JWT functions
export async function createToken(userId: string): Promise<string> {
    return new SignJWT({ userId })
        .setProtectedHeader({ alg: "HS256" })
        .setIssuedAt()
        .setExpirationTime("7d")
        .sign(JWT_SECRET);
}

export async function verifyToken(
    token: string
): Promise<{ userId: string } | null> {
    try {
        const { payload } = await jwtVerify(token, JWT_SECRET);
        return { userId: payload.userId as string };
    } catch {
        return null;
    }
}

// Cookie helpers
export async function setAuthCookie(token: string) {
    const cookieStore = await cookies();
    cookieStore.set("auth-token", token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        maxAge: 60 * 60 * 24 * 7, // 7 days
        path: "/",
    });
}

export async function getAuthCookie(): Promise<string | undefined> {
    const cookieStore = await cookies();
    return cookieStore.get("auth-token")?.value;
}

export async function removeAuthCookie() {
    const cookieStore = await cookies();
    cookieStore.delete("auth-token");
}

// Get current user from cookie
export async function getCurrentUserId(): Promise<string | null> {
    const token = await getAuthCookie();
    if (!token) return null;

    const payload = await verifyToken(token);
    return payload?.userId || null;
}
