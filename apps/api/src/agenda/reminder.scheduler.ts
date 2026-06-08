import { Injectable, Logger } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import { PrismaService } from '../prisma/prisma.service';
import { NotificationsService } from '../notifications/notifications.service';

/**
 * Polls each minute for AgendaReminders whose target time (waktuMulai - offset)
 * falls in the last minute, then dispatches notifications via the configured
 * channel. Each reminder is fired at most once (`sentAt` is set).
 */
@Injectable()
export class ReminderScheduler {
  private readonly logger = new Logger('Reminder');

  constructor(
    private readonly prisma: PrismaService,
    private readonly notifications: NotificationsService,
  ) {}

  @Cron(CronExpression.EVERY_MINUTE)
  async tick() {
    const now = new Date();
    const windowStart = new Date(now.getTime() - 60 * 1000);

    const reminders = await this.prisma.agendaReminder.findMany({
      where: { sentAt: null },
      include: {
        agenda: {
          include: {
            peserta: { include: { user: { select: { id: true, nama: true } } } },
            pic: { select: { id: true } },
          },
        },
      },
    });

    for (const r of reminders) {
      const target = new Date(r.agenda.waktuMulai.getTime() - r.offsetMinutes * 60 * 1000);
      if (target > now || target < windowStart) continue;

      const recipients = new Set<string>();
      if (r.agenda.picUserId) recipients.add(r.agenda.picUserId);
      for (const p of r.agenda.peserta) if (p.userId) recipients.add(p.userId);

      if (recipients.size === 0) continue;

      const offsetLabel =
        r.offsetMinutes >= 60 * 24
          ? `${Math.round(r.offsetMinutes / (60 * 24))} hari`
          : r.offsetMinutes >= 60
            ? `${Math.round(r.offsetMinutes / 60)} jam`
            : `${r.offsetMinutes} menit`;

      const title = `Pengingat agenda H-${offsetLabel}`;
      const body = `${r.agenda.judul} — ${r.agenda.lokasi} (${r.agenda.waktuMulai.toLocaleString('id-ID')})`;

      await this.notifications.notify({
        userIds: Array.from(recipients),
        type: 'AGENDA_REMINDER',
        title,
        body,
        link: `/agenda/${r.agenda.id}`,
        channels: {
          push: r.channel === 'PUSH',
          email: r.channel === 'EMAIL',
          wa: r.channel === 'WA',
        },
      });

      await this.prisma.agendaReminder.update({
        where: { id: r.id },
        data: { sentAt: now },
      });
    }

    if (reminders.length) this.logger.debug(`processed ${reminders.length} reminders`);
  }
}
