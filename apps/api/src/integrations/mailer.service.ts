import { Injectable, Logger } from '@nestjs/common';
import * as nodemailer from 'nodemailer';

@Injectable()
export class MailerService {
  private readonly logger = new Logger('Mailer');
  private transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST ?? 'localhost',
    port: Number(process.env.SMTP_PORT ?? 1025),
    secure: false,
    auth: process.env.SMTP_USER
      ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASSWORD ?? '' }
      : undefined,
  });

  async send(to: string, subject: string, body: string) {
    try {
      await this.transporter.sendMail({
        from: process.env.SMTP_FROM ?? 'no-reply@balaikota.local',
        to,
        subject,
        text: body,
        html: `<pre style="font-family: ui-sans-serif, system-ui">${escapeHtml(body)}</pre>`,
      });
    } catch (e) {
      this.logger.warn(`mail send failed: ${(e as Error).message}`);
    }
  }
}

function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c] ?? c));
}
