import nodemailer from "nodemailer";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
	const { name, email, message } = await req.json();

	try {
		const transporter = nodemailer.createTransport({
			service: "gmail",
			auth: {
				user: process.env.NEXT_PUBLIC_GMAIL_USER,
				pass: process.env.NEXT_PUBLIC_GMAIL_PASS,
			},
		});

		const mailOptions = {
			from: email,
			to: process.env.NEXT_PUBLIC_EMAIL_HOST,
			subject: `Portfolio Contact Form | New Message from ${name}`,
			text: message,
			html: `<p>You have a new message from your portfolio contact form</p>
             <p><strong>Name:</strong> ${name}</p>
             <p><strong>Email:</strong> ${email}</p>
             <p><strong>Message:</strong> ${message}</p>`,
		};

		await transporter.sendMail(mailOptions);

		return NextResponse.json(
			{ message: "Email sent successfully" },
			{ status: 200 }
		);
	} catch (error) {
		return NextResponse.json(
			{ message: "Error sending email", error },
			{ status: 500 }
		);
	}
}
