import { Injectable, NotFoundException } from '@nestjs/common';
import { SuratStatus } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { NotificationsService } from '../notifications/notifications.service';
import { CreateDisposisiDto, UpdateDisposisiStatusDto } from './dto/disposisi.dto';
import type { SessionUser } from '@sbk/shared-types';

@Injectable()
export class DisposisiService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly notifications: NotificationsService,
  ) {}

  async create(actor: SessionUser, dto: CreateDisposisiDto) {
    const surat = await this.prisma.surat.findUnique({ where: { id: dto.suratId } });
    if (!surat) throw new NotFoundException('Surat not found');

    const created = await this.prisma.$transaction(async (tx) => {
      const rows = await Promise.all(
        dto.kepadaUserIds.map((kepadaUserId) =>
          tx.disposisi.create({
            data: {
              suratId: dto.suratId,
              dariUserId: actor.id,
              kepadaUserId,
              catatan: dto.catatan,
              deadline: dto.deadline ? new Date(dto.deadline) : null,
              parentDisposisiId: dto.parentDisposisiId,
            },
          }),
        ),
      );

      // bump surat status to DIDISPOSISI if it was just verified or received
      if (surat.status === SuratStatus.DITERIMA || surat.status === SuratStatus.DIVERIFIKASI) {
        await tx.surat.update({
          where: { id: surat.id },
          data: { status: SuratStatus.DIDISPOSISI },
        });
        await tx.suratTimelineEvent.create({
          data: {
            suratId: surat.id,
            eventType: 'STATUS_CHANGED',
            actorId: actor.id,
            note: `Status berubah karena disposisi: ${surat.status} → DIDISPOSISI`,
            meta: { from: surat.status, to: 'DIDISPOSISI', auto: true },
          },
        });
      }

      await tx.suratTimelineEvent.create({
        data: {
          suratId: surat.id,
          eventType: 'DISPOSISI_CREATED',
          actorId: actor.id,
          note: dto.catatan,
          meta: { kepada: dto.kepadaUserIds, count: rows.length },
        },
      });

      return rows;
    });

    // Push notifications outside transaction
    await this.notifications.notify({
      userIds: dto.kepadaUserIds,
      type: 'DISPOSISI',
      title: `Disposisi baru: ${surat.perihal}`,
      body: dto.catatan,
      link: `/surat/${surat.id}`,
      channels: { push: true, email: true, wa: surat.prioritas === 'URGENT' },
    });

    return created;
  }

  list(suratId: string) {
    return this.prisma.disposisi.findMany({
      where: { suratId },
      orderBy: { createdAt: 'asc' },
      include: {
        dari: { select: { id: true, nama: true } },
        kepada: { select: { id: true, nama: true } },
        childDisposisi: true,
      },
    });
  }

  async updateStatus(actor: SessionUser, id: string, dto: UpdateDisposisiStatusDto) {
    const d = await this.prisma.disposisi.findUnique({ where: { id } });
    if (!d) throw new NotFoundException();
    const updated = await this.prisma.$transaction(async (tx) => {
      const next = await tx.disposisi.update({
        where: { id },
        data: { status: dto.status },
      });
      await tx.suratTimelineEvent.create({
        data: {
          suratId: d.suratId,
          eventType: 'DISPOSISI_STATUS',
          actorId: actor.id,
          note: dto.catatan ?? `Disposisi → ${dto.status}`,
          meta: { disposisiId: id, status: dto.status },
        },
      });
      return next;
    });
    return updated;
  }
}
