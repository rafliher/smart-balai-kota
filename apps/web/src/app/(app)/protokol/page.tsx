'use client';

import Link from 'next/link';
import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, THead, TBody, TR, TH, TD } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';

interface Kegiatan {
  id: string;
  nomorKegiatan: string;
  nama: string;
  jenisVVIP: string;
  lokasi: string;
  tanggal: string;
  status: string;
}

export default function ProtokolListPage() {
  const { data } = useQuery({
    queryKey: ['kegiatan.list'],
    queryFn: () => api.get<Kegiatan[]>('/protokol/kegiatan'),
  });

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Pendampingan VVIP</h1>
      <Card>
        <CardHeader><CardTitle>Daftar Kegiatan</CardTitle></CardHeader>
        <CardContent className="p-0">
          <Table>
            <THead>
              <TR>
                <TH>Nomor</TH>
                <TH>Tanggal</TH>
                <TH>Nama Kegiatan</TH>
                <TH>Jenis VVIP</TH>
                <TH>Lokasi</TH>
                <TH>Status</TH>
              </TR>
            </THead>
            <TBody>
              {data?.map((k) => (
                <TR key={k.id}>
                  <TD><Link href={`/protokol/${k.id}`} className="font-mono text-xs text-primary hover:underline">{k.nomorKegiatan}</Link></TD>
                  <TD>{new Date(k.tanggal).toLocaleDateString('id-ID')}</TD>
                  <TD>{k.nama}</TD>
                  <TD><Badge variant="secondary">{k.jenisVVIP}</Badge></TD>
                  <TD>{k.lokasi}</TD>
                  <TD><Badge variant="info">{k.status}</Badge></TD>
                </TR>
              ))}
              {(!data || data.length === 0) && (
                <TR><TD colSpan={6} className="text-center text-muted-foreground py-8">Belum ada kegiatan.</TD></TR>
              )}
            </TBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
