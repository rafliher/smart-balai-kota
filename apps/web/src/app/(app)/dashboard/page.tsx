'use client';

import { useQuery } from '@tanstack/react-query';
import { Mail, AlertTriangle, ShieldCheck, Building2 } from 'lucide-react';
import { KpiCard } from '@/components/dashboard/kpi-card';
import { api } from '@/lib/api';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Bar, BarChart, CartesianGrid, Cell, Legend, Line, LineChart, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis,
} from 'recharts';

interface Executive {
  agendaHariIni: Array<{ id: string; judul: string; lokasi: string; waktuMulai: string; pimpinan: string }>;
  suratPrioritas: Array<{ id: string; nomorSurat: string; perihal: string; prioritas: string; status: string }>;
  vvipTerdekat: Array<{ id: string; nama: string; jenisVVIP: string; tanggal: string; lokasi: string }>;
  ruanganTerpakai: number;
  suratPerStatus: Array<{ status: string; count: number }>;
  agendaPerPimpinan: Array<{ pimpinan: string; count: number }>;
}

const STATUS_COLORS = ['#1e40af', '#0369a1', '#0d9488', '#65a30d', '#d97706', '#7c3aed'];

export default function DashboardPage() {
  const { data, isLoading } = useQuery({
    queryKey: ['dashboard.executive'],
    queryFn: () => api.get<Executive>('/dashboard/executive'),
  });

  const { data: trend } = useQuery({
    queryKey: ['dashboard.trend'],
    queryFn: () => api.get<Array<{ day: string; count: number }>>('/dashboard/surat-trend'),
  });

  if (isLoading || !data) return <div className="p-8 text-muted-foreground">Memuat dashboard…</div>;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Dashboard Eksekutif</h1>
        <p className="text-sm text-muted-foreground">Ringkasan operasional Sekretariat Daerah hari ini.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <KpiCard title="Agenda Hari Ini" value={data.agendaHariIni.length} Icon={Mail} />
        <KpiCard title="Surat Prioritas Tinggi" value={data.suratPrioritas.length} Icon={AlertTriangle} tone="warning" />
        <KpiCard title="VVIP Terdekat" value={data.vvipTerdekat.length} Icon={ShieldCheck} tone="success" />
        <KpiCard title="Ruangan Terpakai Saat Ini" value={data.ruanganTerpakai} Icon={Building2} tone="default" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Tren Surat Masuk (30 hari)</CardTitle>
            <CardDescription>Jumlah surat masuk per hari.</CardDescription>
          </CardHeader>
          <CardContent className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={trend ?? []}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" fontSize={11} />
                <YAxis fontSize={11} allowDecimals={false} />
                <Tooltip />
                <Line type="monotone" dataKey="count" stroke="hsl(var(--primary))" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Surat per Status</CardTitle>
          </CardHeader>
          <CardContent className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={data.suratPerStatus} dataKey="count" nameKey="status" cx="50%" cy="50%" outerRadius={80} label>
                  {data.suratPerStatus.map((_, i) => (
                    <Cell key={i} fill={STATUS_COLORS[i % STATUS_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend wrapperStyle={{ fontSize: 11 }} />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <Card>
          <CardHeader><CardTitle>Agenda per Pimpinan</CardTitle></CardHeader>
          <CardContent className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data.agendaPerPimpinan}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="pimpinan" fontSize={11} />
                <YAxis fontSize={11} allowDecimals={false} />
                <Tooltip />
                <Bar dataKey="count" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>Surat Prioritas</CardTitle></CardHeader>
          <CardContent className="space-y-2 text-sm">
            {data.suratPrioritas.slice(0, 6).map((s) => (
              <div key={s.id} className="flex justify-between gap-3 border-b last:border-0 pb-1.5">
                <div className="min-w-0">
                  <div className="truncate font-medium">{s.perihal}</div>
                  <div className="text-xs text-muted-foreground truncate">{s.nomorSurat}</div>
                </div>
                <div className="text-xs text-amber-700 font-semibold">{s.prioritas}</div>
              </div>
            ))}
            {data.suratPrioritas.length === 0 && <div className="text-muted-foreground">Tidak ada surat prioritas tinggi.</div>}
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>Agenda Hari Ini</CardTitle></CardHeader>
          <CardContent className="space-y-2 text-sm">
            {data.agendaHariIni.slice(0, 6).map((a) => (
              <div key={a.id} className="flex justify-between gap-3 border-b last:border-0 pb-1.5">
                <div className="min-w-0">
                  <div className="truncate font-medium">{a.judul}</div>
                  <div className="text-xs text-muted-foreground truncate">{a.lokasi} • {a.pimpinan}</div>
                </div>
                <div className="text-xs">{new Date(a.waktuMulai).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })}</div>
              </div>
            ))}
            {data.agendaHariIni.length === 0 && <div className="text-muted-foreground">Tidak ada agenda hari ini.</div>}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
