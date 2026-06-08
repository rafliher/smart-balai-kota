'use client';

import { useEffect, useState } from 'react';
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import timeGridPlugin from '@fullcalendar/timegrid';
import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import type { PimpinanTarget } from '@sbk/shared-types';

interface AgendaEvent {
  id: string;
  judul: string;
  lokasi: string;
  waktuMulai: string;
  waktuSelesai: string;
  pimpinan: PimpinanTarget;
  status: string;
}

const COLOR: Record<PimpinanTarget, string> = {
  GUBERNUR: '#1e40af',
  WAGUB: '#0d9488',
  SEKDA: '#7c3aed',
};

export default function AgendaPage() {
  const [pimpinan, setPimpinan] = useState<PimpinanTarget | undefined>();
  const { data } = useQuery({
    queryKey: ['agenda.list', pimpinan],
    queryFn: () => api.get<AgendaEvent[]>(`/agenda${pimpinan ? `?pimpinan=${pimpinan}` : ''}`),
  });

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle>Kalender Agenda Pimpinan</CardTitle>
          <CardDescription>Agenda Gubernur, Wakil Gubernur, dan Sekda.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex gap-2 mb-4 flex-wrap">
            {(['GUBERNUR', 'WAGUB', 'SEKDA'] as PimpinanTarget[]).map((p) => (
              <Button key={p} size="sm" variant={pimpinan === p ? 'default' : 'outline'} onClick={() => setPimpinan(pimpinan === p ? undefined : p)}>
                {p}
              </Button>
            ))}
          </div>
          <FullCalendar
            plugins={[dayGridPlugin, timeGridPlugin]}
            initialView="timeGridWeek"
            headerToolbar={{ left: 'prev,next today', center: 'title', right: 'dayGridMonth,timeGridWeek,timeGridDay' }}
            locale="id"
            height="auto"
            events={(data ?? []).map((a) => ({
              id: a.id,
              title: `${a.judul} (${a.pimpinan})`,
              start: a.waktuMulai,
              end: a.waktuSelesai,
              backgroundColor: COLOR[a.pimpinan],
              borderColor: COLOR[a.pimpinan],
            }))}
          />
        </CardContent>
      </Card>
    </div>
  );
}
