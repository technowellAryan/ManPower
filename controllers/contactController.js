import { transporter } from "../config/mailer.js";

export const sendContact = async (req, res) => {
  try {
    const { fullName, email, phone, message } = req.body;

    if (!fullName || !email || !phone || !message) {
      return res.status(400).json({ message: "All fields required" });
    }

    await transporter.sendMail({
      from: `"JobDekho" <${process.env.EMAIL_USER}>`,
      to: process.env.ADMIN_EMAIL,
      replyTo: email,
      subject: `New Lead from ${fullName}`,
      html: `<p>${message}</p>`,
    });

    await transporter.sendMail({
      from: `"DekhoJob" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: "We received your message",
      html: `<p>Hi ${fullName}, we will contact you soon.</p>`,
    });

    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Email failed" });
  }
};
