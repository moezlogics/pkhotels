import { BadRequestException, Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { createHash, randomBytes } from 'crypto';
import { User, UserDocument } from '@pakhotels/db/schemas/user.schema';
import { MailService } from '../mail/mail.service';

const BRAND = 'PakHotels';
const ACCENT = '#6d28d9';
const LINK_MINUTES = 60;

const hash = (token: string) => createHash('sha256').update(token).digest('hex');
const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c] as string);

/**
 * "Forgot password" by email.
 *
 * Only a SHA-256 of the token is stored, the link works once and for an hour,
 * and the reply never says whether an address has an account.
 */
@Injectable()
export class PasswordResetService {
  constructor(
    @InjectModel(User.name) private readonly userModel: Model<UserDocument>,
    private readonly mail: MailService,
    private readonly config: ConfigService,
  ) {}

  get enabled(): boolean {
    return this.mail.enabled;
  }

  async request(rawEmail: unknown): Promise<{ ok: true; emailEnabled: boolean }> {
    const email = String(rawEmail ?? '').trim().toLowerCase();
    if (!this.mail.enabled) return { ok: true, emailEnabled: false };
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      throw new BadRequestException('Enter the email address you signed up with');
    }

    const user = await this.userModel.findOne({ email }).select('_id name email isActive');
    if (!user) return { ok: true, emailEnabled: true };

    const token = randomBytes(32).toString('hex');
    await this.userModel.updateOne(
      { _id: user._id },
      {
        $set: {
          resetPasswordHash: hash(token),
          resetPasswordExpires: new Date(Date.now() + LINK_MINUTES * 60_000),
        },
      },
    );

    const web = (this.config.get<string>('WEB_URL') || this.config.get<string>('FRONTEND_URL') || '').replace(/\/$/, '');
    const link = `${web}/reset-password?token=${token}`;
    const name = escapeHtml(String(user.name || '').split(' ')[0] || 'there');

    const text = [
      `Hi ${user.name || 'there'},`,
      '',
      `Someone (hopefully you) asked to reset the password for your ${BRAND} account.`,
      `Open this link within ${LINK_MINUTES} minutes to choose a new one:`,
      link,
      '',
      'If you did not ask for this, ignore this email. Your password stays the same.',
    ].join('\n');

    const html = `<!doctype html><html><body style="margin:0;background:#f4f4f7;font-family:Arial,Helvetica,sans-serif;color:#1f2937">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="padding:32px 12px"><tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:480px;background:#ffffff;border-radius:16px;padding:32px">
<tr><td style="font-size:18px;font-weight:bold;padding-bottom:20px">${BRAND}</td></tr>
<tr><td style="font-size:15px;line-height:1.6">Hi ${name},<br><br>We got a request to reset your password. The button works once, for the next ${LINK_MINUTES} minutes.</td></tr>
<tr><td style="padding:24px 0"><a href="${link}" style="display:inline-block;background:${ACCENT};color:#ffffff;text-decoration:none;font-weight:bold;padding:13px 26px;border-radius:10px">Choose a new password</a></td></tr>
<tr><td style="font-size:13px;line-height:1.6;color:#6b7280">If you did not ask for this, ignore this email. Your password stays the same.<br><br>Button not working? Paste this into your browser:<br><span style="word-break:break-all">${link}</span></td></tr>
</table></td></tr></table></body></html>`;

    await this.mail.send(user.email, `Reset your ${BRAND} password`, text, html);
    return { ok: true, emailEnabled: true };
  }

  async reset(rawToken: unknown, rawPassword: unknown): Promise<{ ok: true; email: string }> {
    const token = String(rawToken ?? '').trim();
    const password = String(rawPassword ?? '');
    if (!/^[a-f0-9]{64}$/.test(token)) {
      throw new BadRequestException('This reset link is not valid. Ask for a new one.');
    }
    if (password.length < 6) throw new BadRequestException('Use at least 6 characters for your password');
    if (password.length > 128) throw new BadRequestException('That password is too long');

    const user = await this.userModel
      .findOne({ resetPasswordHash: hash(token), resetPasswordExpires: { $gt: new Date() } })
      .select('+password +loginAttempts +lockUntil +resetPasswordHash +resetPasswordExpires');
    if (!user) {
      throw new BadRequestException('This reset link has expired or was already used. Ask for a new one.');
    }

    user.password = password; // hashed by the schema's pre-save hook
    user.loginAttempts = 0;
    user.lockUntil = undefined;
    user.resetPasswordHash = undefined;
    user.resetPasswordExpires = undefined;
    user.refreshToken = undefined; // signs out other devices
    await user.save();
    return { ok: true, email: user.email };
  }
}
