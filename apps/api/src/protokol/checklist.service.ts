import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateChecklistDto, UpdateChecklistDto } from './dto';
import type { SessionUser } from '@sbk/shared-types';

@Injectable()
export class ChecklistService {
  constructor(private readonly prisma: PrismaService) {}

  list(kegiatanId: string) {
    return this.prisma.checklistItem.findMany({
      where: { kegiatanId },
      orderBy: [{ fase: 'asc' }, { urutan: 'asc' }],
      include: { doneBy: { select: { id: true, nama: true } } },
    });
  }

  create(kegiatanId: string, dto: CreateChecklistDto) {
    return this.prisma.checklistItem.create({
      data: {
        kegiatanId,
        fase: dto.fase,
        label: dto.label,
        urutan: dto.urutan ?? 0,
      },
    });
  }

  update(actor: SessionUser, id: string, dto: UpdateChecklistDto) {
    return this.prisma.checklistItem.update({
      where: { id },
      data: {
        isDone: dto.isDone,
        doneAt: dto.isDone ? new Date() : null,
        doneById: dto.isDone ? actor.id : null,
        catatan: dto.catatan,
      },
    });
  }

  remove(id: string) {
    return this.prisma.checklistItem.delete({ where: { id } });
  }
}
