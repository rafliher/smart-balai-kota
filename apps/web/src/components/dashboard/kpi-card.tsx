import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import type { LucideIcon } from 'lucide-react';

export function KpiCard({
  title,
  value,
  hint,
  Icon,
  tone = 'default',
}: {
  title: string;
  value: number | string;
  hint?: string;
  Icon: LucideIcon;
  tone?: 'default' | 'warning' | 'success' | 'danger';
}) {
  const toneClass = {
    default: 'bg-primary/10 text-primary',
    warning: 'bg-amber-100 text-amber-700',
    success: 'bg-emerald-100 text-emerald-700',
    danger: 'bg-rose-100 text-rose-700',
  }[tone];
  return (
    <Card>
      <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-2">
        <div>
          <CardDescription>{title}</CardDescription>
          <CardTitle className="text-3xl mt-2">{value}</CardTitle>
        </div>
        <div className={`p-2 rounded-md ${toneClass}`}><Icon className="h-5 w-5" /></div>
      </CardHeader>
      {hint && <CardContent className="pt-0 text-xs text-muted-foreground">{hint}</CardContent>}
    </Card>
  );
}
