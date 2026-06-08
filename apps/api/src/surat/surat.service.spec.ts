import { BadRequestException } from '@nestjs/common';
import { SuratStatus } from '@prisma/client';
import { SuratService } from './surat.service';

describe('SuratService.transition', () => {
  const baseSurat = {
    id: 's1',
    status: SuratStatus.DITERIMA,
    perihal: 'X',
    prioritas: 'NORMAL',
  };

  function makeService(currentStatus: SuratStatus = SuratStatus.DITERIMA) {
    const updated: any = { ...baseSurat, status: currentStatus };
    const tx = {
      surat: { update: jest.fn().mockResolvedValue(updated) },
      suratTimelineEvent: { create: jest.fn().mockResolvedValue({}) },
    };
    const prisma: any = {
      surat: { findUnique: jest.fn().mockResolvedValue({ ...baseSurat, status: currentStatus }) },
      $transaction: (fn: any) => fn(tx),
    };
    const notifications: any = { notify: jest.fn() };
    return { svc: new SuratService(prisma, notifications), tx, prisma };
  }

  it('allows DITERIMA → DIVERIFIKASI', async () => {
    const { svc, tx } = makeService(SuratStatus.DITERIMA);
    await svc.transition({ id: 'u1', nama: 'A', email: '', roles: [], permissions: [] }, 's1', {
      to: SuratStatus.DIVERIFIKASI,
    } as any);
    expect(tx.surat.update).toHaveBeenCalledWith({ where: { id: 's1' }, data: { status: SuratStatus.DIVERIFIKASI } });
    expect(tx.suratTimelineEvent.create).toHaveBeenCalled();
  });

  it('rejects DITERIMA → SELESAI', async () => {
    const { svc } = makeService(SuratStatus.DITERIMA);
    await expect(
      svc.transition({ id: 'u1', nama: 'A', email: '', roles: [], permissions: [] }, 's1', {
        to: SuratStatus.SELESAI,
      } as any),
    ).rejects.toBeInstanceOf(BadRequestException);
  });

  it('always allows transition to ARSIP', async () => {
    const { svc, tx } = makeService(SuratStatus.SELESAI);
    await svc.transition({ id: 'u1', nama: 'A', email: '', roles: [], permissions: [] }, 's1', {
      to: SuratStatus.ARSIP,
    } as any);
    expect(tx.surat.update).toHaveBeenCalled();
  });
});
