import nodemailer from "nodemailer";
import { env } from "../config/env.js";

const transporter = nodemailer.createTransport({
  host: env.MAIL_HOST,
  port: env.MAIL_PORT,
  secure: false,
  auth: {
    user: env.MAIL_USER,
    pass: env.MAIL_PASS,
  },
});

export const sendMail = async ({ to, subject, html }) => {
  await transporter.sendMail({
    from: env.MAIL_FROM,
    to,
    subject,
    html,
  });
};

export const otpEmailTemplate = (name, otp) => `
  <div style="font-family:sans-serif;max-width:480px;margin:auto;">
    <h2>Email Verification</h2>
    <p>Hi <strong>${name}</strong>,</p>
    <p>Your OTP code is:</p>
    <h1 style="letter-spacing:8px;color:#3b82f6;">${otp}</h1>
    <p>This code expires in <strong>${env.OTP_EXPIRES_IN_MINUTES} minutes</strong>.</p>
  </div>
`;
