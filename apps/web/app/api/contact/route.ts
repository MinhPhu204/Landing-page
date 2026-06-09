import nodemailer from "nodemailer"
import { NextResponse } from "next/server"

const MAX_NAME = 80
const MAX_MESSAGE = 2000

const HTML_ESCAPE_MAP: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  "'": "&#39;",
  '"': "&quot;",
}

function sanitizeHTML(str: string) {
  return str.replace(/[&<>'"]/g, (ch) => HTML_ESCAPE_MAP[ch] ?? ch)
}

export async function POST(req: Request) {
  try {
    const body = await req.json()

    const {
      fullName,
      jobTitle,
      email,
      message,
      company,
      phone,
      industry,
      honeypot,
      turnstileToken,
    } = body as Record<string, unknown>

    if (honeypot) {
      return NextResponse.json(
        {
          success: true,
          message: "Email sent successfully",
        },
        { status: 200 }
      )
    }

    if (!turnstileToken || typeof turnstileToken !== "string") {
      return NextResponse.json(
        {
          code: "captcha_required",
          error: "Security verification token is missing",
        },
        { status: 400 }
      )
    }

    const secretKey = process.env.TURNSTILE_SECRET_KEY

    if (!secretKey) {
      throw new Error("Missing TURNSTILE_SECRET_KEY")
    }

    try {
      const verifyResponse = await fetch(
        "https://challenges.cloudflare.com/turnstile/v0/siteverify",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            secret: secretKey,
            response: turnstileToken,
          }),
        }
      )

      const verifyData = (await verifyResponse.json()) as {
        success: boolean
        "error-codes"?: string[]
      }

      if (!verifyData.success) {
        console.error("Turnstile verification failed:", verifyData["error-codes"])
        return NextResponse.json(
          {
            code: "captcha_invalid",
            error: "Security verification failed. Please try again.",
          },
          { status: 400 }
        )
      }
    } catch (err) {
      console.error("Turnstile fetch error:", err)
      return NextResponse.json(
        {
          code: "captcha_failed",
          error: "Verification service is unavailable. Please try again later.",
        },
        { status: 500 }
      )
    }

    const fn = typeof fullName === "string" ? fullName.trim() : ""
    const jt = typeof jobTitle === "string" ? jobTitle.trim() : ""
    const em = typeof email === "string" ? email.trim() : ""
    const msg = typeof message === "string" ? message.trim() : ""
    const cmp = typeof company === "string" ? company.trim() : ""
    const ph = typeof phone === "string" ? phone.trim() : ""
    const ind = typeof industry === "string" ? industry.trim() : ""

    if (!fn || !jt || !em || !msg || !ph || !ind || !cmp) {
      return NextResponse.json(
        {
          code: "required",
          error: "All required fields must be filled",
        },
        { status: 400 }
      )
    }

    if (
      fn.length > MAX_NAME ||
      jt.length > 150 ||
      cmp.length > 200 ||
      ph.length > 50
    ) {
      return NextResponse.json(
        {
          code: "field_too_long",
          error: "Some fields are too long",
        },
        { status: 400 }
      )
    }

    if (msg.length > MAX_MESSAGE) {
      return NextResponse.json(
        {
          code: "field_too_long",
          error: "Message is too long",
        },
        { status: 400 }
      )
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (!emailRegex.test(em)) {
      return NextResponse.json(
        {
          code: "invalid_email",
          error: "Invalid email format",
        },
        { status: 400 }
      )
    }

    const phoneRegex = /^[0-9+\-\s()]{8,20}$/

    if (ph && !phoneRegex.test(ph)) {
      return NextResponse.json(
        {
          code: "invalid_phone",
          error: "Invalid phone format",
        },
        { status: 400 }
      )
    }

    const industryMap: Record<string, string> = {
      finance: "Tài chính & Ngân hàng",
      retail: "Bán lẻ & Thương mại điện tử",
      manufacturing: "Sản xuất",
      services: "Dịch vụ",
      other: "Khác",
    }

    const industryLabel = industryMap[ind] || ind

    const safeFullName = sanitizeHTML(fn)
    const safeJobTitle = sanitizeHTML(jt)
    const safeMessage = sanitizeHTML(msg)
    const safeEmailDisplay = sanitizeHTML(em)
    const safeCompany = sanitizeHTML(cmp)
    const safePhone = sanitizeHTML(ph)
    const safeIndustry = sanitizeHTML(industryLabel)

    const transporter = nodemailer.createTransport({
      host: process.env.EMAIL_HOST,
      port: Number(process.env.EMAIL_PORT),
      secure: true,
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
      tls: {
        rejectUnauthorized: false,
      },
    })

    await transporter.verify()

    const mailOptions = {
      from: `"KimLong ERP" <${process.env.EMAIL_USER}>`, // domain của bạn
      replyTo: em, // email user nhập
      to: process.env.EMAIL_USER,
      subject: "New Contact — KimLong Soft",

      text: `
${safeFullName} has contacted you.

Position: ${safeJobTitle}
Company: ${safeCompany}
Industry: ${safeIndustry}
Phone: ${safePhone}
Email: ${em}

Message:
${safeMessage}
      `,
      html: `
        <h3>New Contact</h3>
        <p><strong>Name:</strong> ${safeFullName}</p>
        <p><strong>Position:</strong> ${safeJobTitle}</p>
        <p><strong>Company:</strong> ${safeCompany}</p>
        <p><strong>Industry:</strong> ${safeIndustry}</p>
        <p><strong>Phone:</strong> ${safePhone}</p>
        <p><strong>Email:</strong> ${safeEmailDisplay}</p>

        <p>
          <strong>Message:</strong><br />
          ${safeMessage.replace(/\n/g, "<br>")}
        </p>
      `,
    }

    await transporter.sendMail(mailOptions)

    return NextResponse.json(
      {
        success: true,
        message: "Email sent successfully",
      },
      { status: 200 }
    )
  } catch (error) {
    console.error("Error sending email:", error)

    return NextResponse.json(
      {
        code: "send_failed",
        error: "Failed to send email",
      },
      { status: 500 }
    )
  }
}
