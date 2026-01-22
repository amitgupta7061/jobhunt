import nodemailer from "nodemailer";

export async function sendOtpEmail(
    email: string,
    otp: string,
    type: "verification" | "login" = "verification"
) {
    // Create transporter inside function to ensure fresh env vars
    const transporter = nodemailer.createTransport({
        host: process.env.EMAIL_HOST || "smtp.gmail.com",
        port: parseInt(process.env.EMAIL_PORT || "587"),
        secure: process.env.EMAIL_SECURE === "true",
        auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS,
        },
    });

    // Debug log
    console.log("Email config:", {
        host: process.env.EMAIL_HOST,
        port: process.env.EMAIL_PORT,
        user: process.env.EMAIL_USER ? "SET" : "NOT SET",
        pass: process.env.EMAIL_PASS ? "SET" : "NOT SET",
    });

    const subject =
        type === "verification"
            ? "Verify your InternHunt account"
            : "Your InternHunt login code";

    const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
    </head>
    <body style="margin: 0; padding: 0; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background-color: #0a0a0a;">
      <div style="max-width: 600px; margin: 0 auto; padding: 40px 20px;">
        <div style="background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%); border-radius: 16px; padding: 40px; border: 1px solid #2d2d44;">
          <div style="text-align: center; margin-bottom: 30px;">
            <h1 style="margin: 0; font-size: 28px; color: #ffffff;">
              Intern<span style="color: #a855f7;">Hunt</span>
            </h1>
          </div>
          
          <div style="text-align: center;">
            <h2 style="color: #ffffff; font-size: 24px; margin-bottom: 10px;">
              ${type === "verification" ? "Verify Your Email" : "Login Code"}
            </h2>
            <p style="color: #a1a1aa; font-size: 16px; margin-bottom: 30px;">
              ${type === "verification"
            ? "Enter this code to verify your email address and activate your account."
            : "Enter this code to complete your login."}
            </p>
            
            <div style="background: linear-gradient(135deg, #a855f7, #ec4899); border-radius: 12px; padding: 3px; display: inline-block; margin-bottom: 30px;">
              <div style="background: #1a1a2e; border-radius: 10px; padding: 20px 40px;">
                <span style="font-size: 36px; font-weight: bold; letter-spacing: 8px; color: #ffffff;">
                  ${otp}
                </span>
              </div>
            </div>
            
            <p style="color: #71717a; font-size: 14px; margin-bottom: 0;">
              This code will expire in <strong style="color: #a855f7;">10 minutes</strong>
            </p>
          </div>
          
          <div style="margin-top: 40px; padding-top: 20px; border-top: 1px solid #2d2d44; text-align: center;">
            <p style="color: #52525b; font-size: 12px; margin: 0;">
              If you didn't request this code, you can safely ignore this email.
            </p>
          </div>
        </div>
      </div>
    </body>
    </html>
  `;

    const fromAddress = process.env.EMAIL_FROM || `"InternHunt" <${process.env.EMAIL_USER}>`;

    await transporter.sendMail({
        from: fromAddress,
        to: email,
        subject,
        html,
    });
}
