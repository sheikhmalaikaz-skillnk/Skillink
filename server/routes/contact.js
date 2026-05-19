import express from 'express'
import nodemailer from 'nodemailer'

const router = express.Router()

// Create transporter
const createTransporter = () => {
  if (process.env.EMAIL_SERVICE === 'gmail') {
    return nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    })
  }

  return nodemailer.createTransport({
    host: process.env.EMAIL_HOST || 'smtp-relay.brevo.com',
    port: process.env.EMAIL_PORT || 587,
    secure: false,
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  })
}

router.post('/', async (req, res) => {
  try {
    const { name, email, subject, message } = req.body

    if (!name || !email || !message) {
      return res.status(400).json({
        success: false,
        message: 'Name, email, and message are required',
      })
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        success: false,
        message: 'Please enter a valid email address',
      })
    }

    const transporter = createTransporter()
    await transporter.verify()

    // Email to admin
    await transporter.sendMail({
      from: `"Skillink Contact" <${process.env.EMAIL_USER}>`,
      to: process.env.EMAIL_USER,
      replyTo: email,
      subject: `Contact Form: ${subject || 'New Message from ' + name}`,
      html: `
        <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;padding:20px;border:1px solid #e5e7eb;border-radius:8px;">
          <div style="background:#16a34a;padding:20px;border-radius:8px 8px 0 0;">
            <h2 style="color:white;margin:0;">New Contact Message</h2>
          </div>
          <div style="padding:20px;background:#f9fafb;">
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Email:</strong> <a href="mailto:${email}" style="color:#16a34a;">${email}</a></p>
            ${subject ? `<p><strong>Subject:</strong> ${subject}</p>` : ''}
            <p><strong>Message:</strong></p>
            <p style="white-space:pre-wrap;background:white;padding:12px;border-radius:6px;border-left:4px solid #16a34a;">${message}</p>
          </div>
          <div style="padding:15px 20px;background:#e5e7eb;border-radius:0 0 8px 8px;text-align:center;">
            <p style="margin:0;color:#6b7280;font-size:13px;">Sent from Skillink Contact Form</p>
          </div>
        </div>
      `,
    })

    // Auto-reply to user
    await transporter.sendMail({
      from: `"Skillink" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: 'We received your message - Skillink',
      html: `
        <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;padding:20px;border:1px solid #e5e7eb;border-radius:8px;">
          <div style="background:#16a34a;padding:20px;border-radius:8px 8px 0 0;">
            <h2 style="color:white;margin:0;">Thank you, ${name}!</h2>
          </div>
          <div style="padding:20px;background:#f9fafb;">
            <p>We have received your message and will get back to you within 24 hours.</p>
            <div style="margin:20px 0;padding:15px;background:white;border-left:4px solid #16a34a;border-radius:4px;">
              <p style="margin:0 0 5px;color:#6b7280;font-size:13px;">Your message:</p>
              <p style="margin:0;">${message}</p>
            </div>
            <p>Best regards,<br><strong style="color:#16a34a;">Skillink Team</strong></p>
          </div>
        </div>
      `,
    })

    return res.status(200).json({
      success: true,
      message: 'Message sent successfully! We will get back to you soon.',
    })

  } catch (error) {
    console.error('Contact form error:', error)

    if (error.code === 'EAUTH') {
      return res.status(500).json({
        success: false,
        message: 'Email authentication failed. Check email configuration.',
      })
    }

    if (error.code === 'ECONNECTION') {
      return res.status(500).json({
        success: false,
        message: 'Could not connect to email service.',
      })
    }

    return res.status(500).json({
      success: false,
      message: 'Failed to send message. Please try again later.',
    })
  }
})

export default router