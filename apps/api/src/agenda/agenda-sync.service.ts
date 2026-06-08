import { Injectable, Logger } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { GoogleCalendarService } from '../integrations/google-calendar.service';
import { OutlookCalendarService } from '../integrations/outlook-calendar.service';

interface GoogleTokens {
  access_token: string;
  refresh_token?: string;
}

@Injectable()
export class AgendaSyncService {
  private readonly logger = new Logger('AgendaSync');

  constructor(
    private readonly prisma: PrismaService,
    private readonly google: GoogleCalendarService,
    private readonly outlook: OutlookCalendarService,
  ) {}

  /**
   * Sync an Agenda to the configured external calendar for its PIC.
   * No-op if PIC has no tokens. Stores externalCalendarId on success.
   */
  async upsert(agendaId: string) {
    const a = await this.prisma.agenda.findUnique({
      where: { id: agendaId },
      include: { pic: true },
    });
    if (!a?.pic) return;

    const event = {
      summary: a.judul,
      description: a.deskripsi ?? '',
      location: a.lokasi,
      start: { dateTime: a.waktuMulai.toISOString(), timeZone: 'Asia/Jakarta' },
      end: { dateTime: a.waktuSelesai.toISOString(), timeZone: 'Asia/Jakarta' },
    };

    if (a.pic.googleTokens) {
      const tokens = a.pic.googleTokens as unknown as GoogleTokens;
      const externalId = await this.google.upsertEvent(
        tokens,
        event,
        a.externalCalendarId ?? undefined,
      );
      if (externalId) {
        await this.prisma.agenda.update({
          where: { id: a.id },
          data: { externalCalendarId: externalId, externalProvider: 'GOOGLE' },
        });
      }
    } else if (a.pic.outlookTokens) {
      const tokens = a.pic.outlookTokens as unknown as { access_token: string };
      const externalId = await this.outlook.upsertEvent(
        tokens.access_token,
        {
          subject: a.judul,
          body: { contentType: 'Text', content: a.deskripsi ?? '' },
          start: event.start,
          end: event.end,
          location: { displayName: a.lokasi },
        },
        a.externalCalendarId ?? undefined,
      );
      if (externalId) {
        await this.prisma.agenda.update({
          where: { id: a.id },
          data: { externalCalendarId: externalId, externalProvider: 'OUTLOOK' },
        });
      }
    }
  }
}
