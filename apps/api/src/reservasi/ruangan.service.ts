import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateRuanganDto, UpdateRuanganDto } from './dto';

@Injectable()
export class RuanganService {
  constructor(private readonly prisma: PrismaService) {}

  list() {
    return this.prisma.ruangan.findMany({
      orderBy: { nama: 'asc' },
      include: { fasilitas: true, penanggungJawab: { select: { id: true, nama: true } } },
    });
  }

  async get(id: string) {
    const r = await this.prisma.ruangan.findUnique({
      where: { id },
      include: { fasilitas: true, penanggungJawab: { select: { id: true, nama: true } } },
    });
    if (!r) throw new NotFoundException();
    return r;
  }

  create(dto: CreateRuanganDto) {
    return this.prisma.ruangan.create({
      data: {
        nama: dto.nama,
        lokasi: dto.lokasi,
        kapasitas: dto.kapasitas,
        deskripsi: dto.deskripsi,
        fotoMinioKey: dto.fotoMinioKey,
        penanggungJawabId: dto.penanggungJawabId,
        fasilitas: dto.fasilitas
          ? { create: dto.fasilitas.map((f) => ({ fasilitas: f })) }
          : undefined,
      },
      include: { fasilitas: true },
    });
  }

  async update(id: string, dto: UpdateRuanganDto) {
    if (dto.fasilitas) {
      await this.prisma.ruanganFasilitas.deleteMany({ where: { ruanganId: id } });
      await this.prisma.ruanganFasilitas.createMany({
        data: dto.fasilitas.map((f) => ({ ruanganId: id, fasilitas: f })),
      });
    }
    const { fasilitas: _drop, ...rest } = dto;
    return this.prisma.ruangan.update({ where: { id }, data: rest });
  }

  remove(id: string) {
    return this.prisma.ruangan.update({ where: { id }, data: { isActive: false } });
  }
}
