import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { Prisma, SuratStatus } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { NotificationsService } from '../notifications/notifications.service';
import {
  CreateSuratDto,
  ListSuratQuery,
  TransitionSuratDto,
  UpdateSuratDto,
} from './dto/surat.dto';
import type { SessionUser } from '@sbk/shared-types';

/**
 * Allowed transitions for a Surat. Centralized so it can be validated at the
 * service boundary and surfaced to the UI. Edges are intentionally narrow —
 * audit trail is the timeline events table, status is a strict ladder.
 */
const ALLOWED: Record<SuratStatus, SuratStatus[]> = {
  DITERIMA: [SuratStatus.DIVERIFIKASI, SuratStatus.ARSIP],
  DIVERIFIKASI: [SuratStatus.DIDISPOSISI, SuratStatus.ARSIP],
  DIDISPOSISI: [SuratStatus.DIPROSES, SuratStatus.ARSIP],
  DIPROSES: [SuratStatus.SELESAI, SuratStatus.ARSIP],
  SELESAI: [SuratStatus.ARSIP],
  ARSIP: [],
};

@Injectable()
export class SuratService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly notifications: NotificationsService,
  ) {}

  async create(actor: SessionUser, dto: CreateSuratDto) {
    return this.prisma.$transaction(async (tx) => {
      const surat = await tx.surat.create({
        data: {
          nomorSurat: dto.nomorSurat,
          tanggalSurat: new Date(dto.tanggalSurat),
          pengirim: dto.pengirim,
          perihal: dto.perihal,
          klasifikasi: dto.klasifikasi,
          prioritas: dto.prioritas,
          pimpinanTarget: dto.pimpinanTarget,
          ringkasan: dto.ringkasan,
          createdById: actor.id,
          status: SuratStatus.DITERIMA,
        },
      });
      await tx.suratTimelineEvent.create({
        data: {
          suratId: surat.id,
          eventType: 'CREATED',
          actorId: actor.id,
          note: `Surat diregistrasi oleh ${actor.nama}`,
        },
      });
      return surat;
    });
  }

  async list(q: ListSuratQuery) {
    const where: Prisma.SuratWhereInput = {
      status: q.status,
      pimpinanTarget: q.pimpinanTarget,
      prioritas: q.prioritas,
      ...(q.q && {
        OR: [
          { perihal: { contains: q.q, mode: 'insensitive' } },
          { pengirim: { contains: q.q, mode: 'insensitive' } },
          { nomorSurat: { contains: q.q, mode: 'insensitive' } },
        ],
      }),
    };
    const page = q.page ?? 1;
    const pageSize = q.pageSize ?? 20;
    const [data, total] = await this.prisma.$transaction([
      this.prisma.surat.findMany({
        where,
        orderBy: { tanggalSurat: 'desc' },
        skip: (page - 1) * pageSize,
        take: pageSize,
        include: { createdBy: { select: { id: true, nama: true } } },
      }),
      this.prisma.surat.count({ where }),
    ]);
    return { data, total, page, pageSize };
  }

  async get(id: string) {
    const surat = await this.prisma.surat.findUnique({
      where: { id },
      include: {
        createdBy: { select: { id: true, nama: true, email: true } },
        disposisi: {
          orderBy: { createdAt: 'asc' },
          include: {
            dari: { select: { id: true, nama: true } },
            kepada: { select: { id: true, nama: true } },
          },
        },
        timelineEvents: {
          orderBy: { createdAt: 'asc' },
          include: { actor: { select: { id: true, nama: true } } },
        },
      },
    });
    if (!surat) throw new NotFoundException();
    return surat;
  }

  async update(id: string, dto: UpdateSuratDto) {
    await this.assertExists(id);
    return this.prisma.surat.update({ where: { id }, data: dto });
  }

  async transition(actor: SessionUser, id: string, dto: TransitionSuratDto) {
    const surat = await this.prisma.surat.findUnique({ where: { id } });
    if (!surat) throw new NotFoundException();

    const allowed = ALLOWED[surat.status];
    if (!allowed.includes(dto.to)) {
      throw new BadRequestException(
        `Transisi ${surat.status} → ${dto.to} tidak diperbolehkan`,
      );
    }

    return this.prisma.$transaction(async (tx) => {
      const updated = await tx.surat.update({
        where: { id },
        data: { status: dto.to },
      });
      await tx.suratTimelineEvent.create({
        data: {
          suratId: id,
          eventType: 'STATUS_CHANGED',
          actorId: actor.id,
          note: dto.catatan ?? `Status berubah: ${surat.status} → ${dto.to}`,
          meta: { from: surat.status, to: dto.to },
        },
      });
      return updated;
    });
  }

  async dashboard() {
    const now = new Date();
    const startOfDay = new Date(now);
    startOfDay.setHours(0, 0, 0, 0);

    const [hariIni, belumDitindaklanjuti, jatuhTempo, selesai] =
      await this.prisma.$transaction([
        this.prisma.surat.count({
          where: { createdAt: { gte: startOfDay } },
        }),
        this.prisma.surat.count({
          where: { status: { in: ['DITERIMA', 'DIVERIFIKASI', 'DIDISPOSISI'] } },
        }),
        this.prisma.disposisi.count({
          where: { deadline: { lt: now }, status: { not: 'SELESAI' } },
        }),
        this.prisma.surat.count({ where: { status: 'SELESAI' } }),
      ]);

    return { hariIni, belumDitindaklanjuti, jatuhTempo, selesai };
  }

  private async assertExists(id: string) {
    const s = await this.prisma.surat.findUnique({ where: { id } });
    if (!s) throw new NotFoundException();
  }
}
