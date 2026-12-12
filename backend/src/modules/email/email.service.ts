import { ConfigService } from "@nestjs/config";
import { Injectable } from "@nestjs/common";
import { Resend } from "resend";

@Injectable()
export class EmailService {
  private resend: Resend;

  constructor(private configService: ConfigService) {
    this.resend = new Resend(this.configService.get("RESEND_API_KEY"));
  }

  async sendVerificationEmail(to: string, token: string) {
    const appUrl = this.configService.get("APP_URL");
    const verificationLink = `${appUrl}/verify-email?token=${token}`;

    const html = `
      <p>Please verify your email by clicking the link below:</p>
      <a href="${verificationLink}">Verify Email</a>
    `;

    return this.sendEmail(to, "Verify your email", html);
  }

  async sendEmail(to: string, subject: string, html: string) {
    try {
      const response = await this.resend.emails.send({
        from: "siap@sales-intelligence.com",
        to,
        subject,
        html,
      });
      return response;
    } catch (error) {
      const message = error instanceof Error ? error.message : "Failed to send email";
      throw new Error(message, { cause: error });
    }
  }
}
