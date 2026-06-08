import { BadRequestException, ConflictException } from '@nestjs/common';
import { ReservasiService } from './reservasi.service';

describe('ReservasiService.create', () => {
  function makeService(overlap = false) {
    const prisma: any = {
      reservasi: {
        findFirst: jest.fn().mockResolvedValue(overlap ? { id: 'r-overlap' } : null),
        create: jest.fn().mockResolvedValue({ id: 'r-new' }),
      },
    };
    return { svc: new ReservasiService(prisma, { notify: jest.fn() } as any), prisma };
  }

  const actor = { id: 'u1', nama: 'A', email: '', roles: [], permissions: [] };

  it('rejects when jamSelesai <= jamMulai', async () => {
    const { svc } = makeService(false);
    await expect(
      svc.create(actor, {
        ruanganId: 'r1',
        instansi: 'X',
        agenda: 'Y',
        tanggal: '2030-01-01',
        jamMulai: '2030-01-01T10:00:00Z',
        jamSelesai: '2030-01-01T09:00:00Z',
        jumlahPeserta: 5,
      } as any),
    ).rejects.toBeInstanceOf(BadRequestException);
  });

  it('rejects on overlap', async () => {
    const { svc } = makeService(true);
    await expect(
      svc.create(actor, {
        ruanganId: 'r1',
        instansi: 'X',
        agenda: 'Y',
        tanggal: '2030-01-01',
        jamMulai: '2030-01-01T10:00:00Z',
        jamSelesai: '2030-01-01T11:00:00Z',
        jumlahPeserta: 5,
      } as any),
    ).rejects.toBeInstanceOf(ConflictException);
  });

  it('creates when no overlap', async () => {
    const { svc, prisma } = makeService(false);
    await svc.create(actor, {
      ruanganId: 'r1',
      instansi: 'X',
      agenda: 'Y',
      tanggal: '2030-01-01',
      jamMulai: '2030-01-01T10:00:00Z',
      jamSelesai: '2030-01-01T11:00:00Z',
      jumlahPeserta: 5,
    } as any);
    expect(prisma.reservasi.create).toHaveBeenCalled();
  });
});
