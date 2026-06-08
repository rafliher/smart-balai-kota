import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { NotificationsGateway } from './notifications.gateway';
import { MailerService } from '../integrations/mailer.service';
import { WhatsappService } from '../integrations/whatsapp.service';

export interface NotifyInput {
  userIds: string[];
  type: string;
  title: string;
  body: string;
  link?: string;
  channels?: { push?: boolean; email?: boolean; wa?: boolean };
}

@Injectable()
export class NotificationsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly gateway: NotificationsGateway,
    private readonly mailer: MailerService,
    private readonly wa: WhatsappService,
  ) {}

  async notify(input: NotifyInput) {
    const channels = { push: true, email: false, wa: false, ...input.channels };

    const records = await this.prisma.$transaction(
      input.userIds.map((userId) =>
        this.prisma.notification.create({
          data: {
            userId,
            type: input.type,
            title: input.title,
            body: input.body,
            link: input.link,
          },
        }),
      ),
    );

    if (channels.push) {
      for (const n of records) {
        this.gateway.pushToUser(n.userId, {
          id: n.id,
          type: n.type,
          title: n.title,
          body: n.body,
          link: n.link ?? undefined,
          createdAt: n.createdAt.toISOString(),
        });
      }
    }

    if (channels.email || channels.wa) {
      const users = await this.prisma.user.findMany({
        where: { id: { in: input.userIds } },
        select: { id: true, email: true, nama: true },
      });
      for (const u of users) {
        if (channels.email)
          this.mailer.send(u.email, input.title, input.body).catch(() => undefined);
        if (channels.wa)
          this.wa.send(u.email, `${input.title}\n${input.body}`).catch(() => undefined);
      }
    }

    return records;
  }

  listForUser(userId: string) {
    return this.prisma.notification.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
      take: 50,
    });
  }

  markRead(userId: string, id: string) {
    return this.prisma.notification.updateMany({
      where: { id, userId },
      data: { isRead: true },
    });
  }

  markAllRead(userId: string) {
    return this.prisma.notification.updateMany({
      where: { userId, isRead: false },
      data: { isRead: true },
    });
  }
}
