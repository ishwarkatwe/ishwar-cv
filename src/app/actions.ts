"use server";

import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function sendEmail(formData: FormData) {
    const name = formData.get("name") as string;
    const email = formData.get("email") as string;
    const subject = formData.get("subject") as string;
    const message = formData.get("message") as string;

    if (!name || !email || !message) {
        return { error: "Name, email, and message are required." };
    }

    try {
        const { data, error } = await resend.emails.send({
            from: "Portfolio Contact Form <onboarding@resend.dev>",
            to: ["ishwar.katwe0816@gmail.com"], // Using the email found in contact page
            subject: `Contact Form: ${subject || "New Message"}`,
            replyTo: email,
            text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
            html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e2e8f0; border-radius: 8px;">
          <h2 style="color: #2563eb; border-bottom: 1px solid #e2e8f0; padding-bottom: 10px;">New Contact Form Message</h2>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Subject:</strong> ${subject || "N/A"}</p>
          <div style="margin-top: 20px; padding: 15px; background-color: #f8fafc; border-radius: 4px;">
            <p style="white-space: pre-wrap;">${message}</p>
          </div>
          <p style="font-size: 12px; color: #64748b; margin-top: 20px;">
            Sent from your portfolio website.
          </p>
        </div>
      `,
        });

        if (error) {
            console.error("Resend error:", error);
            return { error: "Failed to send email. Please try again later." };
        }

        return { success: "Message sent successfully! I'll get back to you soon." };
    } catch (err) {
        console.error("Server action error:", err);
        return { error: "An unexpected error occurred. Please try again later." };
    }
}
