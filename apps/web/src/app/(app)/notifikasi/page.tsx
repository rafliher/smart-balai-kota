'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface Notif {
  id: string;
  type: string;
  title: string;
  body: string;
  link?: string;
  isRead: boolean;
  createdAt: string;
}

export default function NotifikasiPage() {
  const qc = useQueryClient();
  const { data } = useQuery({
    queryKey: ['notifikasi.list'],
    queryFn: () => api.get<Notif[]>('/notifications'),
  });

  const readAll = useMutation({
    mutationFn: () => api.patch('/notifications/read-all'),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['notifikasi.list'] }),
  });

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Notifikasi</h1>
        <Button variant="outline" size="sm" onClick={() => readAll.mutate()}>Tandai semua dibaca</Button>
      </div>

      <Card>
        <CardHeader><CardTitle>Riwayat Notifikasi</CardTitle></CardHeader>
        <CardContent className="divide-y">
          {data?.map((n) => (
            <div key={n.id} className="py-3">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="font-medium flex gap-2 items-center">
                    {n.title}
                    {!n.isRead && <Badge variant="destructive">Baru</Badge>}
                  </div>
                  <div className="text-sm text-muted-foreground mt-0.5">{n.body}</div>
                </div>
                <div className="text-xs text-muted-foreground whitespace-nowrap">{new Date(n.createdAt).toLocaleString('id-ID')}</div>
              </div>
            </div>
          ))}
          {(!data || data.length === 0) && <div className="py-6 text-muted-foreground text-sm">Tidak ada notifikasi.</div>}
        </CardContent>
      </Card>
    </div>
  );
}
