'use client';

import Link from 'next/link';
import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { CalendarRange } from 'lucide-react';

interface Ruangan {
  id: string;
  nama: string;
  lokasi: string;
  kapasitas: number;
  fasilitas: Array<{ fasilitas: string }>;
}

export default function RuanganListPage() {
  const { data } = useQuery({
    queryKey: ['ruangan.list'],
    queryFn: () => api.get<Ruangan[]>('/ruangan'),
  });

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Reservasi Ruangan Balai Kota</h1>
          <p className="text-sm text-muted-foreground">Daftar ruangan dan kalender booking.</p>
        </div>
        <Link href="/ruangan/kalender">
          <Button variant="outline"><CalendarRange className="h-4 w-4 mr-1" /> Buka Kalender</Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {data?.map((r) => (
          <Card key={r.id}>
            <CardHeader>
              <CardTitle>{r.nama}</CardTitle>
              <div className="text-sm text-muted-foreground">{r.lokasi}</div>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="text-sm">Kapasitas: <b>{r.kapasitas}</b> orang</div>
              <div className="flex flex-wrap gap-1.5">
                {r.fasilitas.map((f) => <Badge key={f.fasilitas} variant="secondary">{f.fasilitas}</Badge>)}
              </div>
              <Link href={`/ruangan/kalender?ruanganId=${r.id}`}>
                <Button className="w-full" size="sm">Lihat Kalender</Button>
              </Link>
            </CardContent>
          </Card>
        ))}
        {(!data || data.length === 0) && <div className="text-muted-foreground">Belum ada ruangan.</div>}
      </div>
    </div>
  );
}
