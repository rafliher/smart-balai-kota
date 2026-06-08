import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class SearchService {
  constructor(private readonly prisma: PrismaService) {}

  async globalSearch(q: string) {
    if (!q || q.trim().length < 2) return { surat: [], agenda: [], ruangan: [], kegiatan: [] };
    const term = q.trim();
    const ilike = (field: string) => ({ [field]: { contains: term, mode: 'insensitive' as const } });

    const [surat, agenda, ruangan, kegiatan] = await this.prisma.$transaction([
      this.prisma.surat.findMany({
        where: { OR: [ilike('perihal'), ilike('pengirim'), ilike('nomorSurat')] },
        take: 10,
        select: { id: true, nomorSurat: true, perihal: true, pengirim: true },
      }),
      this.prisma.agenda.findMany({
        where: { OR: [ilike('judul'), ilike('lokasi')] },
        take: 10,
        select: { id: true, judul: true, lokasi: true, waktuMulai: true },
      }),
      this.prisma.ruangan.findMany({
        where: { OR: [ilike('nama'), ilike('lokasi')] },
        take: 10,
        select: { id: true, nama: true, lokasi: true },
      }),
      this.prisma.kegiatanProtokol.findMany({
        where: { OR: [ilike('nama'), ilike('lokasi'), ilike('penyelenggara')] },
        take: 10,
        select: { id: true, nama: true, lokasi: true, tanggal: true },
      }),
    ]);

    return { surat, agenda, ruangan, kegiatan };
  }
}
