import { BadRequestException, ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { Prisma, ReservasiStatus } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { NotificationsService } from '../notifications/notifications.service';
import { CreateReservasiDto, DecideReservasiDto } from './dto';
import type { SessionUser } from '@sbk/shared-types';

@Injectable()
export class ReservasiService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly notifications: NotificationsService,
  ) {}

  async create(actor: SessionUser, dto: CreateReservasiDto) {
    const start = new Date(dto.jamMulai);
    const end = new Date(dto.jamSelesai);
    if (end <= start) throw new BadRequestException('jamSelesai harus setelah jamMulai');

    // Application-level pre-check (DB GIST exclusion is the source of truth).
    await this.assertNoOverlap(dto.ruanganId, start, end);

    try {
      return await this.prisma.reservasi.create({
        data: {
          ruanganId: dto.ruanganId,
          pemohonId: actor.id,
          instansi: dto.instansi,
          agenda: dto.agenda,
          tanggal: new Date(dto.tanggal),
          jamMulai: start,
          jamSelesai: end,
          jumlahPeserta: dto.jumlahPeserta,
          status: ReservasiStatus.MENUNGGU_PERSETUJUAN,
        },
      });
    } catch (e) {
      if (
        e instanceof Prisma.PrismaClientUnknownRequestError ||
        e instanceof Prisma.PrismaClientKnownRequestError
      ) {
        if (String((e as Error).message).includes('reservasi_no_overlap')) {
          throw new ConflictException('Jadwal bentrok dengan reservasi lain');
        }
      }
      throw e;
    }
  }

  async decide(actor: SessionUser, id: string, dto: DecideReservasiDto) {
    const r = await this.prisma.reservasi.findUnique({
      where: { id },
      include: { ruangan: true, pemohon: { select: { id: true, nama: true, email: true } } },
    });
    if (!r) throw new NotFoundException();
    if (r.status !== ReservasiStatus.MENUNGGU_PERSETUJUAN) {
      throw new BadRequestException('Reservasi tidak dalam status menunggu');
    }

    const updated = await this.prisma.reservasi.update({
      where: { id },
      data: {
        status: dto.status,
        approvedById: actor.id,
        approvedAt: new Date(),
        alasanTolak: dto.status === 'DITOLAK' ? dto.alasanTolak ?? null : null,
      },
    });

    await this.notifications.notify({
      userIds: [r.pemohonId],
      type: 'RESERVASI',
      title: `Reservasi ${r.ruangan.nama}: ${dto.status}`,
      body:
        dto.status === 'DISETUJUI'
          ? `Reservasi Anda untuk ${r.agenda} telah disetujui.`
          : `Reservasi Anda ditolak: ${dto.alasanTolak ?? '-'}`,
      link: `/ruangan/booking/${r.id}`,
      channels: { push: true, email: true },
    });

    return updated;
  }

  list(query: { ruanganId?: string; status?: ReservasiStatus; tanggal?: string }) {
    return this.prisma.reservasi.findMany({
      where: {
        ruanganId: query.ruanganId,
        status: query.status,
        ...(query.tanggal && { tanggal: new Date(query.tanggal) }),
      },
      orderBy: { jamMulai: 'asc' },
      include: {
        ruangan: { select: { id: true, nama: true, lokasi: true } },
        pemohon: { select: { id: true, nama: true } },
      },
    });
  }

  calendar(start: string, end: string, ruanganId?: string) {
    return this.prisma.reservasi.findMany({
      where: {
        ruanganId,
        status: { in: ['MENUNGGU_PERSETUJUAN', 'DISETUJUI'] },
        jamMulai: { gte: new Date(start) },
        jamSelesai: { lte: new Date(end) },
      },
      select: {
        id: true,
        agenda: true,
        ruanganId: true,
        jamMulai: true,
        jamSelesai: true,
        status: true,
      },
    });
  }

  async dashboard() {
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59);

    const [total, terpakai, kosong, bulanIni] = await this.prisma.$transaction([
      this.prisma.ruangan.count({ where: { isActive: true } }),
      this.prisma.reservasi.count({
        where: {
          status: 'DISETUJUI',
          jamMulai: { lte: now },
          jamSelesai: { gte: now },
        },
      }),
      this.prisma.ruangan.count({
        where: {
          isActive: true,
          reservasi: {
            none: {
              status: 'DISETUJUI',
              jamMulai: { lte: now },
              jamSelesai: { gte: now },
            },
          },
        },
      }),
      this.prisma.reservasi.count({
        where: { tanggal: { gte: startOfMonth, lte: endOfMonth } },
      }),
    ]);
    return { total, terpakai, kosong, bulanIni };
  }

  private async assertNoOverlap(ruanganId: string, start: Date, end: Date) {
    const overlap = await this.prisma.reservasi.findFirst({
      where: {
        ruanganId,
        status: { in: ['MENUNGGU_PERSETUJUAN', 'DISETUJUI'] },
        jamMulai: { lt: end },
        jamSelesai: { gt: start },
      },
    });
    if (overlap) throw new ConflictException('Jadwal bentrok dengan reservasi lain');
  }
}
