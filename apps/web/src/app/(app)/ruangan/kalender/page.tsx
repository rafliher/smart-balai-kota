'use client';

import { useSearchParams } from 'next/navigation';
import { RoomCalendar } from '@/components/kalender/room-calendar';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

export default function RuanganKalenderPage() {
  const sp = useSearchParams();
  const ruanganId = sp.get('ruanganId') ?? undefined;
  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle>Kalender Reservasi {ruanganId ? `(filter ruangan)` : ''}</CardTitle>
          <CardDescription>Klik tanggal untuk membuat reservasi baru.</CardDescription>
        </CardHeader>
        <CardContent>
          <RoomCalendar ruanganId={ruanganId} />
        </CardContent>
      </Card>
    </div>
  );
}
