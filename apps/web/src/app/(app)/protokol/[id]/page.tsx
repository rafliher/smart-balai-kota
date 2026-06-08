'use client';

import { use } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Check, Square } from 'lucide-react';

interface Kegiatan {
  id: string;
  nama: string;
  jenisVVIP: string;
  tanggal: string;
  lokasi: string;
  status: string;
  checklist: Array<{ id: string; fase: 'PRE' | 'DURING' | 'POST'; label: string; isDone: boolean }>;
}

const FASE_LABEL = { PRE: 'Sebelum Acara', DURING: 'Saat Acara', POST: 'Setelah Acara' } as const;

export default function ProtokolDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const qc = useQueryClient();
  const { data, isLoading } = useQuery({
    queryKey: ['kegiatan.detail', id],
    queryFn: () => api.get<Kegiatan>(`/protokol/kegiatan/${id}`),
  });

  const toggle = useMutation({
    mutationFn: (item: { id: string; isDone: boolean }) =>
      api.patch(`/protokol/kegiatan/${id}/checklist/${item.id}`, { isDone: item.isDone }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['kegiatan.detail', id] }),
  });

  if (isLoading || !data) return <div className="p-6 text-muted-foreground">Memuat…</div>;

  const byFase = (fase: Kegiatan['checklist'][number]['fase']) =>
    data.checklist.filter((c) => c.fase === fase);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">{data.nama}</h1>
        <div className="text-sm text-muted-foreground">{data.lokasi} • {new Date(data.tanggal).toLocaleDateString('id-ID')}</div>
        <div className="mt-2 flex gap-2"><Badge>{data.jenisVVIP}</Badge><Badge variant="info">{data.status}</Badge></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {(['PRE', 'DURING', 'POST'] as const).map((fase) => (
          <Card key={fase}>
            <CardHeader>
              <CardTitle>{FASE_LABEL[fase]}</CardTitle>
              <CardDescription>{byFase(fase).filter((c) => c.isDone).length}/{byFase(fase).length} selesai</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
              {byFase(fase).map((c) => (
                <button
                  key={c.id}
                  className="flex items-center gap-2 w-full text-left text-sm hover:bg-accent rounded px-2 py-1.5"
                  onClick={() => toggle.mutate({ id: c.id, isDone: !c.isDone })}
                >
                  {c.isDone
                    ? <Check className="h-4 w-4 text-emerald-600" />
                    : <Square className="h-4 w-4 text-muted-foreground" />}
                  <span className={c.isDone ? 'line-through text-muted-foreground' : ''}>{c.label}</span>
                </button>
              ))}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
