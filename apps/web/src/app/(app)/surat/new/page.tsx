'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { api } from '@/lib/api';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

export default function NewSuratPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    nomorSurat: '',
    tanggalSurat: new Date().toISOString().slice(0, 10),
    pengirim: '',
    perihal: '',
    klasifikasi: 'BIASA',
    prioritas: 'NORMAL',
    pimpinanTarget: 'GUBERNUR',
    ringkasan: '',
  });
  const [loading, setLoading] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      const created = await api.post<{ id: string }>('/surat', form);
      toast.success('Surat tersimpan');
      router.push(`/surat/${created.id}`);
    } catch (e) {
      toast.error((e as Error).message ?? 'Gagal menyimpan');
    } finally {
      setLoading(false);
    }
  }

  function set<K extends keyof typeof form>(k: K, v: (typeof form)[K]) {
    setForm((f) => ({ ...f, [k]: v }));
  }

  return (
    <Card className="max-w-3xl">
      <CardHeader><CardTitle>Registrasi Surat Baru</CardTitle></CardHeader>
      <CardContent>
        <form onSubmit={submit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Field label="Nomor Surat"><Input value={form.nomorSurat} onChange={(e) => set('nomorSurat', e.target.value)} required /></Field>
          <Field label="Tanggal Surat"><Input type="date" value={form.tanggalSurat} onChange={(e) => set('tanggalSurat', e.target.value)} required /></Field>
          <Field label="Pengirim"><Input value={form.pengirim} onChange={(e) => set('pengirim', e.target.value)} required /></Field>
          <Field label="Pimpinan Target">
            <Select value={form.pimpinanTarget} onChange={(v) => set('pimpinanTarget', v)} options={['GUBERNUR','WAGUB','SEKDA']} />
          </Field>
          <Field label="Klasifikasi">
            <Select value={form.klasifikasi} onChange={(v) => set('klasifikasi', v)} options={['BIASA','PENTING','RAHASIA','SANGAT_RAHASIA']} />
          </Field>
          <Field label="Prioritas">
            <Select value={form.prioritas} onChange={(v) => set('prioritas', v)} options={['LOW','NORMAL','HIGH','URGENT']} />
          </Field>
          <Field label="Perihal" full><Input value={form.perihal} onChange={(e) => set('perihal', e.target.value)} required /></Field>
          <Field label="Ringkasan" full>
            <textarea
              value={form.ringkasan}
              onChange={(e) => set('ringkasan', e.target.value)}
              className="w-full h-24 rounded-md border bg-background px-3 py-2 text-sm"
            />
          </Field>
          <div className="md:col-span-2 flex gap-2 justify-end">
            <Button variant="outline" type="button" onClick={() => router.back()}>Batal</Button>
            <Button type="submit" disabled={loading}>{loading ? 'Menyimpan…' : 'Simpan'}</Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}

function Field({ label, children, full }: { label: string; children: React.ReactNode; full?: boolean }) {
  return (
    <div className={full ? 'md:col-span-2 space-y-1.5' : 'space-y-1.5'}>
      <label className="text-sm font-medium">{label}</label>
      {children}
    </div>
  );
}

function Select({ value, onChange, options }: { value: string; onChange: (v: string) => void; options: string[] }) {
  return (
    <select value={value} onChange={(e) => onChange(e.target.value)} className="h-10 w-full rounded-md border bg-background px-3 text-sm">
      {options.map((o) => <option key={o} value={o}>{o}</option>)}
    </select>
  );
}
