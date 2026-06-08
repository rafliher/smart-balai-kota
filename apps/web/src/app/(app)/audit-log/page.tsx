'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

/**
 * Audit log viewer placeholder — backend records to AuditLog table on every
 * mutating call. Wire this page to a future /audit-logs endpoint with filters.
 */
export default function AuditLogPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Audit Log</h1>
      <Card>
        <CardHeader>
          <CardTitle>Riwayat Aktivitas</CardTitle>
          <CardDescription>Setiap aksi perubahan tercatat lengkap di sini.</CardDescription>
        </CardHeader>
        <CardContent className="text-sm text-muted-foreground">
          Endpoint <code>GET /audit-logs</code> belum diekspos sebagai REST publik. Tambahkan controller di
          modul auditing untuk melayani filter berdasarkan actor, entityType, dan rentang waktu.
        </CardContent>
      </Card>
    </div>
  );
}
