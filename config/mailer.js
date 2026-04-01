import dotenv from "dotenv";
dotenv.config(); // ✅ ensure env is loaded

import nodemailer from "nodemailer";

// ✅ Transporter (Hostinger stable config)
export const transporter = nodemailer.createTransport({
  host: "smtp.hostinger.com",
  port: 587,
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

// ✅ Verify transporter
transporter.verify((error) => {
  if (error) {
    console.error("❌ Mailer error:", error);
  } else {
    console.log("✅ Mailer ready");
  }
});

/**
 * 📩 SEND EMAIL TO ADMIN (Premium Red Theme)
 */
export const sendAdminEmail = async ({ fullName, email, phone, message }) => {
  const mailOptions = {
    from: `"JobDekho" <${process.env.EMAIL_USER}>`,
    to: process.env.ADMIN_EMAIL,
    replyTo: email,
    subject: `🔥 New Lead from ${fullName}`,
    html: `
      <div style="font-family:Inter, sans-serif; background:#f8f9fa; padding:20px;">
        <div style="max-width:600px;margin:auto;background:#fff;border-radius:16px;overflow:hidden;box-shadow:0 10px 30px rgba(0,0,0,0.08);">
          
          <div style="background:linear-gradient(135deg,#C8102E,#E63939);padding:30px;text-align:center;color:#fff;">
            <h2 style="margin:0;">🚀 New Contact Lead</h2>
          </div>

          <div style="padding:30px;color:#222;">
            <p><b>You received a new inquiry:</b></p>

            <div style="background:#fff0f0;padding:20px;border-left:5px solid #C8102E;border-radius:10px;">
              <p><b>Name:</b> ${fullName}</p>
              <p><b>Email:</b> ${email}</p>
              <p><b>Phone:</b> ${phone}</p>
            </div>

            <p style="margin-top:20px;"><b>Message:</b></p>
            <div style="background:#f4f4f4;padding:15px;border-radius:8px;">
              ${message}
            </div>

            <p style="margin-top:20px;color:#555;">
              ⚡ Respond quickly to convert this lead.
            </p>
          </div>

          <div style="background:#111;color:#aaa;text-align:center;padding:15px;font-size:12px;">
            JobDekho Admin • ${new Date().toLocaleDateString()}
          </div>

        </div>
      </div>
    `,
  };

  const info = await transporter.sendMail(mailOptions);
  console.log("📩 Admin Email Sent:", info.messageId);
};

/**
 * 💌 AUTO REPLY TO USER (Premium MNC Style)
 */
export const sendAutoReply = async ({ fullName, email, message }) => {
  const firstName = fullName.split(" ")[0];

  const mailOptions = {
    from: `"DekhoJob Support" <${process.env.EMAIL_USER}>`,
    to: email,
    subject: `Hi ${firstName}, we got your message`,
    html: `
      <div style="font-family:Inter, sans-serif;background:#f8f9fa;padding:20px;">
        <div style="max-width:600px;margin:auto;background:#fff;border-radius:16px;overflow:hidden;box-shadow:0 10px 30px rgba(0,0,0,0.08);">

          <div style="background:linear-gradient(135deg,#C8102E,#FF4D4D);padding:35px;text-align:center;color:#fff;">
            <h2 style="margin:0;">Thank You for Contacting Us ❤️</h2>
          </div>

          <div style="padding:30px;color:#222;">
            <h3 style="color:#C8102E;">Hi ${firstName},</h3>

            <p>We’ve received your message and our team is already working on it.</p>

            <div style="background:#fff0f0;padding:20px;border-left:5px solid #C8102E;border-radius:10px;margin:20px 0;">
              <b>Your Message:</b><br/>
              <i>"${message.substring(0, 200)}"</i>
            </div>

            <p><b>What happens next?</b></p>
            <ul>
              <li>Our team reviews your request</li>
              <li>You’ll get a response within 24 hours</li>
              <li>We’ll contact you via this email</li>
            </ul>

            <a href="https://dekhojob.com"
              style="display:inline-block;background:#C8102E;color:#fff;padding:12px 25px;border-radius:30px;text-decoration:none;margin-top:20px;">
              Browse Jobs →
            </a>

            <p style="margin-top:30px;">
              Thanks for choosing <b>DekhoJob</b> 
            </p>
          </div>

          <div style="background:#111;color:#aaa;text-align:center;padding:20px;font-size:12px;">
            DekhoJob • Patna,Bihar<br/>
            © ${new Date().getFullYear()} All rights reserved
          </div>

        </div>
      </div>
    `,
  };

  const info = await transporter.sendMail(mailOptions);
  console.log("💚 Auto Reply Sent:", info.messageId);
};