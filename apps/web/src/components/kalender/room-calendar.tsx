'use client';

import { useEffect, useState } from 'react';
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import timeGridPlugin from '@fullcalendar/timegrid';
import interactionPlugin from '@fullcalendar/interaction';
import { api } from '@/lib/api';

interface CalEvent {
  id: string;
  agenda: string;
  ruanganId: string;
  jamMulai: string;
  jamSelesai: string;
  status: 'MENUNGGU_PERSETUJUAN' | 'DISETUJUI';
}

const STATUS_COLOR: Record<CalEvent['status'], string> = {
  MENUNGGU_PERSETUJUAN: '#d97706',
  DISETUJUI: '#1e40af',
};

export function RoomCalendar({ ruanganId }: { ruanganId?: string }) {
  const [events, setEvents] = useState<CalEvent[]>([]);
  const [range, setRange] = useState<{ start: string; end: string } | null>(null);

  useEffect(() => {
    if (!range) return;
    const qs = new URLSearchParams({ start: range.start, end: range.end, ...(ruanganId ? { ruanganId } : {}) });
    api.get<CalEvent[]>(`/reservasi/calendar?${qs}`).then(setEvents).catch(() => undefined);
  }, [range, ruanganId]);

  return (
    <FullCalendar
      plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
      initialView="timeGridWeek"
      headerToolbar={{ left: 'prev,next today', center: 'title', right: 'dayGridMonth,timeGridWeek,timeGridDay' }}
      locale="id"
      slotMinTime="07:00:00"
      slotMaxTime="20:00:00"
      height="auto"
      datesSet={(arg) => setRange({ start: arg.start.toISOString(), end: arg.end.toISOString() })}
      events={events.map((e) => ({
        id: e.id,
        title: e.agenda,
        start: e.jamMulai,
        end: e.jamSelesai,
        backgroundColor: STATUS_COLOR[e.status],
        borderColor: STATUS_COLOR[e.status],
      }))}
    />
  );
}
