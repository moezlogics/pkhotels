import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

/* nodemailer ships without types; this is the slice of it we use. */
interface Transport {
  sendMail(opts: { from: string; to: string; subject: string; text: string; html: string }): Promise<unknown>;
}
// eslint-disable-next-line @typescript-eslint/no-require-imports
const nodemailer = require('nodemailer') as {
  createTransport(opts: Record<string, unknown>): Transport;
};

/**
 * Sends email through any SMTP account (Gmail app password, Zoho, Brevo,
 * Hostinger mail, ...). Set SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS and
 * MAIL_FROM in apps/api/.env. Until they are set, `enabled` is false and the
 * site offers its other ways back in instead of a dead "email me" button.
 */
@Injectable()
export class MailService {
  private readonly logger = new Logger(MailService.name);
  private transport: Transport | null = null;

  constructor(private readonly config: ConfigService) {}

  get enabled(): boolean {
    return Boolean(
      this.config.get<string>('SMTP_HOST') &&
        this.config.get<string>('SMTP_USER') &&
        this.config.get<string>('SMTP_PASS'),
    );
  }

  private getTransport(): Transport {
    if (this.transport) return this.transport;
    const port = Number(this.config.get<string>('SMTP_PORT') || 587);
    this.transport = nodemailer.createTransport({
      host: this.config.get<string>('SMTP_HOST'),
      port,
      secure: port === 465,
      auth: {
        user: this.config.get<string>('SMTP_USER'),
        pass: this.config.get<string>('SMTP_PASS'),
      },
    });
    return this.transport;
  }

  /** Resolves to false (and logs) instead of throwing, so callers never leak SMTP errors. */
  async send(to: string, subject: string, text: string, html: string): Promise<boolean> {
    if (!this.enabled) return false;
    const from =
      this.config.get<string>('MAIL_FROM') || this.config.get<string>('SMTP_USER') || '';
    try {
      await this.getTransport().sendMail({ from, to, subject, text, html });
      return true;
    } catch (err) {
      this.logger.error(`Could not send "${subject}" to ${to}: ${(err as Error).message}`);
      return false;
    }
  }
}
