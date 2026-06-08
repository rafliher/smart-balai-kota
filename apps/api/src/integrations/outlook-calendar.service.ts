import { Injectable, Logger } from '@nestjs/common';
import { Client } from '@microsoft/microsoft-graph-client';

interface OutlookEvent {
  subject: string;
  body?: { contentType: 'HTML' | 'Text'; content: string };
  start: { dateTime: string; timeZone: string };
  end: { dateTime: string; timeZone: string };
  location?: { displayName: string };
}

@Injectable()
export class OutlookCalendarService {
  private readonly logger = new Logger('Outlook');

  private clientFor(accessToken: string) {
    return Client.init({ authProvider: (done) => done(null, accessToken) });
  }

  async upsertEvent(accessToken: string, event: OutlookEvent, externalId?: string) {
    if (!process.env.OUTLOOK_CLIENT_ID) return null;
    try {
      const client = this.clientFor(accessToken);
      if (externalId) {
        await client.api(`/me/events/${externalId}`).update(event);
        return externalId;
      }
      const res = await client.api('/me/events').post(event);
      return (res as { id?: string }).id ?? null;
    } catch (e) {
      this.logger.warn(`upsertEvent failed: ${(e as Error).message}`);
      return null;
    }
  }

  async deleteEvent(accessToken: string, externalId: string) {
    if (!process.env.OUTLOOK_CLIENT_ID) return;
    try {
      await this.clientFor(accessToken).api(`/me/events/${externalId}`).delete();
    } catch (e) {
      this.logger.warn(`deleteEvent failed: ${(e as Error).message}`);
    }
  }
}
