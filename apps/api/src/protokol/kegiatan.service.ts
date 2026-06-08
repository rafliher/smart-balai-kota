import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateKegiatanDto, SetTimDto, UpdateKegiatanStatusDto } from './dto';

@Injectable()
export class KegiatanService {
  constructor(private readonly prisma: PrismaService) {}

  list() {
    return this.prisma.kegiatanProtokol.findMany({
      orderBy: { tanggal: 'desc' },
      include: {
        pic: { select: { id: true, nama: true } },
        tim: { include: { anggota: { include: { user: { select: { id: true, nama: true } } } } } },
      },
    });
  }

  async get(id: string) {
    const k = await this.prisma.kegiatanProtokol.findUnique({
      where: { id },
      include: {
        pic: { select: { id: true, nama: true } },
        tim: { include: { anggota: { include: { user: { select: { id: true, nama: true } } } } } },
        checklist: { orderBy: [{ fase: 'asc' }, { urutan: 'asc' }] },
        laporan: true,
      },
    });
    if (!k) throw new NotFoundException();
    return k;
  }

  create(dto: CreateKegiatanDto) {
    return this.prisma.kegiatanProtokol.create({
      data: {
        nomorKegiatan: dto.nomorKegiatan,
        nama: dto.nama,
        jenisVVIP: dto.jenisVVIP,
        lokasi: dto.lokasi,
        tanggal: new Date(dto.tanggal),
        waktuMulai: new Date(dto.waktuMulai),
        waktuSelesai: new Date(dto.waktuSelesai),
        penyelenggara: dto.penyelenggara,
        picUserId: dto.picUserId,
        catatan: dto.catatan,
      },
    });
  }

  updateStatus(id: string, dto: UpdateKegiatanStatusDto) {
    return this.prisma.kegiatanProtokol.update({ where: { id }, data: { status: dto.status } });
  }

  async setTim(kegiatanId: string, dto: SetTimDto) {
    return this.prisma.$transaction(async (tx) => {
      const existing = await tx.timProtokol.findUnique({
        where: { kegiatanId_tipe: { kegiatanId, tipe: dto.tipe } },
      });
      const tim = existing
        ? await tx.timProtokol.update({
            where: { id: existing.id },
            data: { picCatatan: dto.picCatatan },
          })
        : await tx.timProtokol.create({
            data: { kegiatanId, tipe: dto.tipe, picCatatan: dto.picCatatan },
          });

      await tx.timProtokolAnggota.deleteMany({ where: { timId: tim.id } });
      if (dto.userIds.length) {
        await tx.timProtokolAnggota.createMany({
          data: dto.userIds.map((userId) => ({ timId: tim.id, userId })),
          skipDuplicates: true,
        });
      }
      return tim;
    });
  }

  async dashboard() {
    const now = new Date();
    const startOfDay = new Date(now);
    startOfDay.setHours(0, 0, 0, 0);
    const endOfDay = new Date(startOfDay);
    endOfDay.setDate(endOfDay.getDate() + 1);
    const startOfWeek = new Date(startOfDay);
    startOfWeek.setDate(startOfDay.getDate() - startOfDay.getDay());

    const [hariIni, mingguIni, vvipAktif, timBertugas] = await this.prisma.$transaction([
      this.prisma.kegiatanProtokol.count({
        where: { tanggal: { gte: startOfDay, lt: endOfDay } },
      }),
      this.prisma.kegiatanProtokol.count({
        where: { tanggal: { gte: startOfWeek } },
      }),
      this.prisma.kegiatanProtokol.count({
        where: {
          status: { in: ['DIRENCANAKAN', 'BERLANGSUNG'] },
          waktuMulai: { gte: now, lt: endOfDay },
        },
      }),
      this.prisma.timProtokol.count(),
    ]);

    return { hariIni, mingguIni, vvipAktif, timBertugas };
  }
}
