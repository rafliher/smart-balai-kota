import { Badge } from '@/components/ui/badge';
import type { SuratPrioritas } from '@sbk/shared-types';

const MAP: Record<SuratPrioritas, { label: string; variant: 'secondary' | 'info' | 'warning' | 'destructive' }> = {
  LOW: { label: 'Rendah', variant: 'secondary' },
  NORMAL: { label: 'Normal', variant: 'info' },
  HIGH: { label: 'Tinggi', variant: 'warning' },
  URGENT: { label: 'Mendesak', variant: 'destructive' },
};

export function PriorityBadge({ value }: { value: SuratPrioritas }) {
  const { label, variant } = MAP[value];
  return <Badge variant={variant}>{label}</Badge>;
}
