'use client';

import Link from 'next/link';
import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, THead, TBody, TR, TH, TD } from '@/components/ui/table';
import { StatusBadge } from '@/components/surat/status-badge';
import { PriorityBadge } from '@/components/surat/priority-badge';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';

interface SuratRow {
  id: string;
  nomorSurat: string;
  tanggalSurat: string;
  pengirim: string;
  perihal: string;
  prioritas: any;
  status: any;
  pimpinanTarget: string;
}

export default function SuratListPage() {
  const { data } = useQuery({
    queryKey: ['surat.list'],
    queryFn: () => api.get<{ data: SuratRow[]; total: number }>('/surat?page=1&pageSize=50'),
  });

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Tracking Surat Pimpinan</h1>
          <p className="text-sm text-muted-foreground">Surat Gubernur, Wakil Gubernur, dan Sekretaris Daerah.</p>
        </div>
        <Link href="/surat/new">
          <Button><Plus className="h-4 w-4 mr-1" /> Registrasi Surat</Button>
        </Link>
      </div>

      <Card>
        <CardHeader><CardTitle>Daftar Surat</CardTitle></CardHeader>
        <CardContent className="p-0">
          <Table>
            <THead>
              <TR>
                <TH>Nomor</TH>
                <TH>Tanggal</TH>
                <TH>Pengirim</TH>
                <TH>Perihal</TH>
                <TH>Pimpinan</TH>
                <TH>Prioritas</TH>
                <TH>Status</TH>
              </TR>
            </THead>
            <TBody>
              {data?.data.map((s) => (
                <TR key={s.id} className="cursor-pointer">
                  <TD><Link href={`/surat/${s.id}`} className="font-mono text-xs text-primary hover:underline">{s.nomorSurat}</Link></TD>
                  <TD>{new Date(s.tanggalSurat).toLocaleDateString('id-ID')}</TD>
                  <TD>{s.pengirim}</TD>
                  <TD className="max-w-md truncate">{s.perihal}</TD>
                  <TD>{s.pimpinanTarget}</TD>
                  <TD><PriorityBadge value={s.prioritas} /></TD>
                  <TD><StatusBadge value={s.status} /></TD>
                </TR>
              ))}
              {(!data || data.data.length === 0) && (
                <TR><TD colSpan={7} className="text-center text-muted-foreground py-8">Belum ada data.</TD></TR>
              )}
            </TBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
