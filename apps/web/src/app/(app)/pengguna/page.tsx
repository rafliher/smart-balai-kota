'use client';

import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, THead, TBody, TR, TH, TD } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';

interface UserRow {
  id: string;
  nama: string;
  email: string;
  jabatan?: string;
  isActive: boolean;
  roles: Array<{ role: { id: string; key: string; label: string } }>;
}

export default function PenggunaPage() {
  const { data } = useQuery({
    queryKey: ['users.list'],
    queryFn: () => api.get<UserRow[]>('/users'),
  });

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Manajemen Pengguna</h1>
      <Card>
        <CardHeader><CardTitle>Daftar Pengguna</CardTitle></CardHeader>
        <CardContent className="p-0">
          <Table>
            <THead>
              <TR><TH>Nama</TH><TH>Email</TH><TH>Jabatan</TH><TH>Role</TH><TH>Status</TH></TR>
            </THead>
            <TBody>
              {data?.map((u) => (
                <TR key={u.id}>
                  <TD>{u.nama}</TD>
                  <TD>{u.email}</TD>
                  <TD>{u.jabatan ?? '-'}</TD>
                  <TD className="space-x-1">
                    {u.roles.map((r) => <Badge key={r.role.id} variant="secondary">{r.role.label}</Badge>)}
                  </TD>
                  <TD>{u.isActive ? <Badge variant="success">Aktif</Badge> : <Badge variant="outline">Nonaktif</Badge>}</TD>
                </TR>
              ))}
            </TBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
