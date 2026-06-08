'use client';

import { use } from 'react';
import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { StatusBadge } from '@/components/surat/status-badge';
import { PriorityBadge } from '@/components/surat/priority-badge';
import { SuratTimeline, type TimelineEvent } from '@/components/surat/surat-timeline';
import type { SuratStatus } from '@sbk/shared-types';

interface SuratDetail {
  id: string;
  nomorSurat: string;
  tanggalSurat: string;
  pengirim: string;
  perihal: string;
  ringkasan?: string;
  prioritas: any;
  status: SuratStatus;
  pimpinanTarget: string;
  klasifikasi: string;
  createdBy: { id: string; nama: string };
  disposisi: Array<{
    id: string;
    catatan: string;
    deadline?: string;
    status: string;
    dari: { id: string; nama: string };
    kepada: { id: string; nama: string };
  }>;
  timelineEvents: TimelineEvent[];
}

export default function SuratDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { data, isLoading } = useQuery({
    queryKey: ['surat.detail', id],
    queryFn: () => api.get<SuratDetail>(`/surat/${id}`),
  });

  if (isLoading || !data) return <div className="p-6 text-muted-foreground">Memuat…</div>;

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <div className="font-mono text-xs text-muted-foreground">{data.nomorSurat}</div>
          <h1 className="text-2xl font-bold">{data.perihal}</h1>
          <div className="text-sm text-muted-foreground mt-1">Dari: {data.pengirim} • Untuk: {data.pimpinanTarget}</div>
        </div>
        <div className="flex gap-2"><PriorityBadge value={data.prioritas} /><StatusBadge value={data.status} /></div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Tracking Surat</CardTitle>
          <CardDescription>Visualisasi alur status dan riwayat perubahan.</CardDescription>
        </CardHeader>
        <CardContent>
          <SuratTimeline currentStatus={data.status} events={data.timelineEvents} />
        </CardContent>
      </Card>

      <Card>
        <CardHeader><CardTitle>Disposisi</CardTitle></CardHeader>
        <CardContent className="space-y-2">
          {data.disposisi.length === 0 && <div className="text-sm text-muted-foreground">Belum ada disposisi.</div>}
          {data.disposisi.map((d) => (
            <div key={d.id} className="border rounded-md p-3 text-sm">
              <div className="flex justify-between gap-3 flex-wrap">
                <div><span className="text-muted-foreground">Dari</span> <b>{d.dari.nama}</b> → <span className="text-muted-foreground">Kepada</span> <b>{d.kepada.nama}</b></div>
                <div className="text-xs text-muted-foreground">{d.deadline ? `Deadline: ${new Date(d.deadline).toLocaleDateString('id-ID')}` : 'Tanpa deadline'}</div>
              </div>
              <div className="mt-1">{d.catatan}</div>
              <div className="text-xs mt-2 text-muted-foreground">Status: {d.status}</div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
