import { Router } from 'express';
import { db } from '../db.js';
import nodemailer from 'nodemailer';

const router = Router();

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || 'smtp.gmail.com',
  port: parseInt(process.env.SMTP_PORT || '587', 10),
  secure: process.env.SMTP_SECURE === 'true',
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

router.post('/', (req, res) => {
  try {
    const { name, email, phone, service, message } = req.body;
    if (!name || !email || !message) {
      return res.status(400).json({ error: 'Name, email, and message are required' });
    }

    const stmt = db.prepare(
      'INSERT INTO inquiries (name, email, phone, service, message) VALUES (?, ?, ?, ?, ?)'
    );
    const result = stmt.run(name, email || '', phone || '', service || '', message);

    const notifyEmail = process.env.NOTIFY_EMAIL || 'dluxwebuilder786@gmail.com';
    if (process.env.SMTP_USER && process.env.SMTP_PASS) {
      transporter.sendMail({
        from: process.env.SMTP_USER,
        to: notifyEmail,
        subject: `New Contact: ${service || 'General'} - ${name}`,
        text: `Name: ${name}\nEmail: ${email}\nPhone: ${phone || 'N/A'}\nService: ${service || 'N/A'}\n\nMessage:\n${message}`,
        html: `
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Phone:</strong> ${phone || 'N/A'}</p>
          <p><strong>Service:</strong> ${service || 'N/A'}</p>
          <p><strong>Message:</strong></p>
          <p>${message.replace(/\n/g, '<br>')}</p>
        `,
      }).catch((err) => console.error('Email send failed:', err));
    }

    res.status(201).json({ id: result.lastInsertRowid, message: 'Inquiry submitted successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to submit inquiry' });
  }
});

export default router;
