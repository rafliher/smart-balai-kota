'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Mail,
  CalendarDays,
  Building2,
  ShieldCheck,
  Users,
  ClipboardList,
  Bell,
} from 'lucide-react';
import { cn } from '@/lib/cn';
import { hasRole } from '@/lib/auth-client';
import type { RoleKey } from '@sbk/shared-types';

type NavItem = {
  href: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  roles?: RoleKey[];
};

const ITEMS: NavItem[] = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/surat', label: 'Tracking Surat', icon: Mail },
  { href: '/ruangan', label: 'Reservasi Ruangan', icon: Building2 },
  { href: '/protokol', label: 'Pendampingan VVIP', icon: ShieldCheck },
  { href: '/agenda', label: 'Agenda Pimpinan', icon: CalendarDays },
  { href: '/notifikasi', label: 'Notifikasi', icon: Bell },
  { href: '/pengguna', label: 'Pengguna', icon: Users, roles: ['SUPER_ADMIN', 'ADMIN_SETDA'] },
  { href: '/audit-log', label: 'Audit Log', icon: ClipboardList, roles: ['SUPER_ADMIN', 'ADMIN_SETDA'] },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden md:flex w-64 flex-col border-r bg-card">
      <div className="px-6 py-5 border-b">
        <div className="text-base font-bold leading-tight">Smart Balai Kota</div>
        <div className="text-xs text-muted-foreground">Sekretariat Daerah</div>
      </div>
      <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
        {ITEMS.map((item) => {
          if (item.roles && typeof window !== 'undefined' && !hasRole(...item.roles)) return null;
          const active = pathname === item.href || pathname.startsWith(item.href + '/');
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors',
                active
                  ? 'bg-primary text-primary-foreground'
                  : 'text-foreground hover:bg-accent hover:text-accent-foreground',
              )}
            >
              <Icon className="h-4 w-4" />
              {item.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
