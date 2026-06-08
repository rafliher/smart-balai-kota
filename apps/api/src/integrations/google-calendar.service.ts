import { Injectable, Logger } from '@nestjs/common';
import { google, calendar_v3 } from 'googleapis';

/**
 * Thin wrapper around Google Calendar API. Tokens are stored encrypted on User
 * (out of scope for the demo encryption flow — replace with KMS-backed cipher).
 */
@Injectable()
export class GoogleCalendarService {
  private readonly logger = new Logger('GoogleCalendar');

  private clientFor(tokens: { access_token: string; refresh_token?: string }) {
    const oauth2 = new google.auth.OAuth2(
      process.env.GOOGLE_CLIENT_ID,
      process.env.GOOGLE_CLIENT_SECRET,
      process.env.GOOGLE_REDIRECT_URI,
    );
    oauth2.setCredentials(tokens);
    return google.calendar({ version: 'v3', auth: oauth2 });
  }

  async upsertEvent(
    tokens: { access_token: string; refresh_token?: string },
    event: calendar_v3.Schema$Event,
    externalId?: string,
  ) {
    if (!process.env.GOOGLE_CLIENT_ID) return null;
    try {
      const cal = this.clientFor(tokens);
      if (externalId) {
        const res = await cal.events.update({ calendarId: 'primary', eventId: externalId, requestBody: event });
        return res.data.id ?? null;
      }
      const res = await cal.events.insert({ calendarId: 'primary', requestBody: event });
      return res.data.id ?? null;
    } catch (e) {
      this.logger.warn(`upsertEvent failed: ${(e as Error).message}`);
      return null;
    }
  }

  async deleteEvent(tokens: { access_token: string; refresh_token?: string }, externalId: string) {
    if (!process.env.GOOGLE_CLIENT_ID) return;
    try {
      const cal = this.clientFor(tokens);
      await cal.events.delete({ calendarId: 'primary', eventId: externalId });
    } catch (e) {
      this.logger.warn(`deleteEvent failed: ${(e as Error).message}`);
    }
  }
}
