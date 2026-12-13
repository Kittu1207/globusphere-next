import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import pool from '@/lib/db';
const transporter = nodemailer.createTransport({
 host: process.env.SMTP_HOST,
 port: Number(process.env.SMTP_PORT) || 465,
 secure: true,
 auth: {
 user: process.env.SMTP_USER,
 pass: process.env.SMTP_PASS,
 },
});
export async function POST(request) {
 try {
 const { name, email, phone, service, message } = await request.json();
 if (!name || !email) {
 return NextResponse.json({ error: 'Name and email are required' }, { 
status: 400 });
 }
 // 1. Save Lead to MySQL
 const [result] = await pool.execute(
  `INSERT INTO inquiries
  (full_name, work_email, phone, service_interest, message, created_at)
  VALUES (?, ?, ?, ?, ?, NOW())`,
  [name, email, phone || '', service || '', message || '']
);

 // 2. Send Instant Email Alert to GlobusPhere Team
 if (process.env.SMTP_USER && process.env.SMTP_PASS && process.env.SMTP_PASS 
!== 'your_email_password_here') {
 await transporter.sendMail({
 from: `"GlobusPhere Website" <${process.env.SMTP_USER}>`,
 to: process.env.NOTIFY_EMAIL || 'info@globusphere.com',
 replyTo: email,
 subject: `New Consultation Lead: ${name} (${service || 'General'})`,
 html: `
 <div style="font-family: Arial, sans-serif; line-height: 1.6; color: 
#1e293b;">
 <h2 style="color: #0284c7;">New Website Consultation Inquiry</h2>
 <p><strong>Name:</strong> ${name}</p>
 <p><strong>Email:</strong> ${email}</p>
 <p><strong>Phone:</strong> ${phone || 'Not provided'}</p>
 <p><strong>Service Interest:</strong> ${service || 'Not specified'}</p>
 <p><strong>Message:</strong><br/>${message || 'No additional details'}</p>
 <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 
16px 0;" />
 <p style="font-size: 12px; color: #64748b;">Lead ID 
#${result.insertId} • Sent from globusphere.com</p>
 </div>
 `,
 });
 }
 return NextResponse.json({ success: true, id: result.insertId }, { status: 
201 });
 } catch (error) {
 console.error('Contact API Error:', error);
 return NextResponse.json({ error: 'Failed to submit inquiry' }, { status: 
500 });
 }
 }
 