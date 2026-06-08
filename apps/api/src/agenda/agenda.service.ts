import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { AddReminderDto, CreateAgendaDto, UpdateAgendaStatusDto } from './dto';
import { AgendaSyncService } from './agenda-sync.service';
import type { PimpinanTarget } from '@sbk/shared-types';

const DEFAULT_REMINDER_OFFSETS = [
  { offsetMinutes: 24 * 60, channel: 'EMAIL' as const },
  { offsetMinutes: 3 * 60, channel: 'WA' as const },
  { offsetMinutes: 30, channel: 'PUSH' as const },
];

@Injectable()
export class AgendaService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly sync: AgendaSyncService,
  ) {}

  async create(dto: CreateAgendaDto) {
    const start = new Date(dto.waktuMulai);
    const end = new Date(dto.waktuSelesai);

    const bentrok = await this.prisma.agenda.findFirst({
      where: {
        pimpinan: dto.pimpinan,
        status: { notIn: ['DIBATALKAN', 'SELESAI'] },
        waktuMulai: { lt: end },
        waktuSelesai: { gt: start },
      },
    });
    if (bentrok) throw new ConflictException('Agenda bentrok dengan agenda lain');

    const agenda = await this.prisma.agenda.create({
      data: {
        pimpinan: dto.pimpinan,
        judul: dto.judul,
        lokasi: dto.lokasi,
        deskripsi: dto.deskripsi,
        waktuMulai: start,
        waktuSelesai: end,
        picUserId: dto.picUserId,
        peserta: dto.pesertaUserIds
          ? { create: dto.pesertaUserIds.map((userId) => ({ userId })) }
          : undefined,
        reminders: { create: DEFAULT_REMINDER_OFFSETS },
      },
    });

    // Fire-and-forget external calendar sync (only when tokens are configured upstream)
    this.sync.upsert(agenda.id).catch(() => undefined);
    return agenda;
  }

  list(pimpinan?: PimpinanTarget, from?: string, to?: string) {
    return this.prisma.agenda.findMany({
      where: {
        pimpinan,
        waktuMulai: from ? { gte: new Date(from) } : undefined,
        waktuSelesai: to ? { lte: new Date(to) } : undefined,
      },
      orderBy: { waktuMulai: 'asc' },
      include: {
        pic: { select: { id: true, nama: true } },
        peserta: { include: { user: { select: { id: true, nama: true } } } },
      },
    });
  }

  async get(id: string) {
    const a = await this.prisma.agenda.findUnique({
      where: { id },
      include: {
        pic: { select: { id: true, nama: true } },
        peserta: { include: { user: { select: { id: true, nama: true } } } },
        reminders: true,
      },
    });
    if (!a) throw new NotFoundException();
    return a;
  }

  updateStatus(id: string, dto: UpdateAgendaStatusDto) {
    return this.prisma.agenda.update({ where: { id }, data: { status: dto.status } });
  }

  addReminder(id: string, dto: AddReminderDto) {
    return this.prisma.agendaReminder.create({
      data: { agendaId: id, offsetMinutes: dto.offsetMinutes, channel: dto.channel },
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
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);

    const [hariIni, mingguIni, bulanIni, bentrok] = await this.prisma.$transaction([
      this.prisma.agenda.count({
        where: { waktuMulai: { gte: startOfDay, lt: endOfDay } },
      }),
      this.prisma.agenda.count({ where: { waktuMulai: { gte: startOfWeek } } }),
      this.prisma.agenda.count({ where: { waktuMulai: { gte: startOfMonth } } }),
      this.prisma.$queryRaw<Array<{ count: bigint }>>`
        SELECT COUNT(*)::bigint AS count
        FROM "Agenda" a
        WHERE EXISTS (
          SELECT 1 FROM "Agenda" b
          WHERE b.id <> a.id
            AND b."pimpinan" = a."pimpinan"
            AND b."waktuMulai" < a."waktuSelesai"
            AND b."waktuSelesai" > a."waktuMulai"
        )
      `,
    ]);

    return {
      hariIni,
      mingguIni,
      bulanIni,
      bentrok: Number(bentrok[0]?.count ?? 0),
    };
  }
}
