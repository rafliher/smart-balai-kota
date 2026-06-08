import { Check, CircleDot, Clock } from 'lucide-react';
import type { SuratStatus } from '@sbk/shared-types';
import { cn } from '@/lib/cn';

const STAGES: { key: SuratStatus; label: string }[] = [
  { key: 'DITERIMA', label: 'Diterima' },
  { key: 'DIVERIFIKASI', label: 'Verifikasi' },
  { key: 'DIDISPOSISI', label: 'Disposisi' },
  { key: 'DIPROSES', label: 'Proses' },
  { key: 'SELESAI', label: 'Selesai' },
];

export interface TimelineEvent {
  id: string;
  eventType: string;
  note?: string | null;
  createdAt: string;
  actor?: { id: string; nama: string } | null;
  meta?: any;
}

/**
 * Visual surat tracking — stepper + per-event details. Drawn like a delivery
 * status: each stage card lights up when reached; under it we list the
 * timeline events whose `meta.to` falls within that stage.
 */
export function SuratTimeline({
  currentStatus,
  events,
}: {
  currentStatus: SuratStatus;
  events: TimelineEvent[];
}) {
  const currentIdx = Math.max(0, STAGES.findIndex((s) => s.key === currentStatus));

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-5 gap-2">
        {STAGES.map((s, i) => {
          const reached = i <= currentIdx || currentStatus === 'ARSIP';
          const isCurrent = i === currentIdx && currentStatus !== 'ARSIP';
          return (
            <div key={s.key} className="flex flex-col items-center text-center">
              <div
                className={cn(
                  'w-10 h-10 rounded-full flex items-center justify-center border-2 transition-colors',
                  reached ? 'bg-primary text-primary-foreground border-primary' : 'bg-muted text-muted-foreground border-border',
                  isCurrent && 'ring-4 ring-primary/30',
                )}
              >
                {reached ? <Check className="h-4 w-4" /> : <CircleDot className="h-4 w-4" />}
              </div>
              <div className={cn('mt-2 text-xs font-medium', reached ? 'text-foreground' : 'text-muted-foreground')}>
                {s.label}
              </div>
              {i < STAGES.length - 1 && <div className={cn('hidden md:block absolute mt-5 h-0.5 w-full -z-10', reached ? 'bg-primary' : 'bg-border')} />}
            </div>
          );
        })}
      </div>

      <div className="border rounded-lg divide-y">
        {events.length === 0 && <div className="p-4 text-sm text-muted-foreground">Belum ada riwayat.</div>}
        {events.map((e) => (
          <div key={e.id} className="p-3 flex items-start gap-3 text-sm">
            <Clock className="h-4 w-4 mt-0.5 text-muted-foreground" />
            <div className="flex-1 min-w-0">
              <div className="font-medium">{labelEvent(e)}</div>
              {e.note && <div className="text-muted-foreground">{e.note}</div>}
            </div>
            <div className="text-xs text-muted-foreground whitespace-nowrap">
              {new Date(e.createdAt).toLocaleString('id-ID')}
              {e.actor && <div className="text-right">{e.actor.nama}</div>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function labelEvent(e: TimelineEvent) {
  switch (e.eventType) {
    case 'CREATED': return 'Surat diregistrasi';
    case 'STATUS_CHANGED': return `Perubahan status${e.meta ? `: ${e.meta.from} → ${e.meta.to}` : ''}`;
    case 'DISPOSISI_CREATED': return 'Disposisi dibuat';
    case 'DISPOSISI_STATUS': return `Status disposisi: ${e.meta?.status ?? '-'}`;
    default: return e.eventType;
  }
}
