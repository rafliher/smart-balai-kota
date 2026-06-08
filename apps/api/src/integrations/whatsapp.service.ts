import { Injectable, Logger } from '@nestjs/common';

@Injectable()
export class WhatsappService {
  private readonly logger = new Logger('WhatsApp');
  private url = process.env.WA_GATEWAY_URL ?? '';
  private token = process.env.WA_GATEWAY_TOKEN ?? '';

  async send(to: string, message: string) {
    if (!this.url) {
      this.logger.debug(`(no WA gateway configured) -> ${to}: ${message}`);
      return;
    }
    try {
      await fetch(this.url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${this.token}`,
        },
        body: JSON.stringify({ to, message }),
      });
    } catch (e) {
      this.logger.warn(`WA send failed: ${(e as Error).message}`);
    }
  }
}
