import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class DashboardService {
  constructor(private readonly prisma: PrismaService) {}

  /**
   * Executive dashboard — aggregates KPI across all modules.
   * Returned shape is consumed directly by the FE dashboard widgets.
   */
  async executive() {
    const now = new Date();
    const startOfDay = new Date(now);
    startOfDay.setHours(0, 0, 0, 0);
    const endOfDay = new Date(startOfDay);
    endOfDay.setDate(endOfDay.getDate() + 1);

    const [agendaHariIni, suratPrioritas, vvipTerdekat, ruanganTerpakai, suratPerStatus, agendaPerPimpinan] =
      await this.prisma.$transaction([
        this.prisma.agenda.findMany({
          where: { waktuMulai: { gte: startOfDay, lt: endOfDay } },
          orderBy: { waktuMulai: 'asc' },
          take: 10,
          select: { id: true, judul: true, lokasi: true, waktuMulai: true, pimpinan: true },
        }),
        this.prisma.surat.findMany({
          where: { prioritas: { in: ['HIGH', 'URGENT'] }, status: { not: 'ARSIP' } },
          orderBy: { tanggalSurat: 'desc' },
          take: 10,
          select: { id: true, nomorSurat: true, perihal: true, prioritas: true, status: true },
        }),
        this.prisma.kegiatanProtokol.findMany({
          where: { tanggal: { gte: startOfDay } },
          orderBy: { tanggal: 'asc' },
          take: 10,
          select: { id: true, nama: true, jenisVVIP: true, tanggal: true, lokasi: true },
        }),
        this.prisma.reservasi.count({
          where: {
            status: 'DISETUJUI',
            jamMulai: { lte: now },
            jamSelesai: { gte: now },
          },
        }),
        this.prisma.surat.groupBy({
          by: ['status'],
          _count: { _all: true },
          orderBy: { status: 'asc' },
        }),
        this.prisma.agenda.groupBy({
          by: ['pimpinan'],
          _count: { _all: true },
          orderBy: { pimpinan: 'asc' },
        }),
      ]);

    return {
      agendaHariIni,
      suratPrioritas,
      vvipTerdekat,
      ruanganTerpakai,
      suratPerStatus: suratPerStatus.map((s) => ({
        status: s.status,
        count: (s._count as { _all: number })._all,
      })),
      agendaPerPimpinan: agendaPerPimpinan.map((s) => ({
        pimpinan: s.pimpinan,
        count: (s._count as { _all: number })._all,
      })),
    };
  }

  /** 30-day surat trend, for line chart. */
  async suratTrend() {
    const rows = await this.prisma.$queryRaw<Array<{ day: Date; count: bigint }>>`
      SELECT date_trunc('day', "tanggalSurat")::date AS day, COUNT(*)::bigint AS count
      FROM "Surat"
      WHERE "tanggalSurat" >= NOW() - INTERVAL '30 days'
      GROUP BY 1
      ORDER BY 1 ASC
    `;
    return rows.map((r) => ({ day: r.day.toISOString().slice(0, 10), count: Number(r.count) }));
  }
}
