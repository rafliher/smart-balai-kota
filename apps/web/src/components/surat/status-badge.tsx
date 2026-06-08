import { Badge } from '@/components/ui/badge';
import type { SuratStatus } from '@sbk/shared-types';

const MAP: Record<SuratStatus, { label: string; variant: 'secondary' | 'info' | 'warning' | 'success' | 'outline' }> = {
  DITERIMA: { label: 'Diterima', variant: 'secondary' },
  DIVERIFIKASI: { label: 'Diverifikasi', variant: 'info' },
  DIDISPOSISI: { label: 'Didisposisi', variant: 'warning' },
  DIPROSES: { label: 'Diproses', variant: 'info' },
  SELESAI: { label: 'Selesai', variant: 'success' },
  ARSIP: { label: 'Arsip', variant: 'outline' },
};

export function StatusBadge({ value }: { value: SuratStatus }) {
  const { label, variant } = MAP[value];
  return <Badge variant={variant}>{label}</Badge>;
}
