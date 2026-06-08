'use client';

import { useEffect, useState } from 'react';
import { Bell, LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { clearSession, getSessionUser } from '@/lib/auth-client';
import { closeSocket, getSocket } from '@/lib/socket';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import type { NotificationPayload, SessionUser } from '@sbk/shared-types';

export function Topbar() {
  const router = useRouter();
  const [user, setUser] = useState<SessionUser | null>(null);
  const [unread, setUnread] = useState(0);

  useEffect(() => {
    setUser(getSessionUser());
  }, []);

  useEffect(() => {
    const s = getSocket();
    if (!s) return;
    const handler = (n: NotificationPayload) => {
      setUnread((c) => c + 1);
      toast.message(n.title, { description: n.body });
    };
    s.on('notification', handler);
    return () => {
      s.off('notification', handler);
    };
  }, []);

  function logout() {
    clearSession();
    closeSocket();
    router.push('/login');
  }

  return (
    <header className="h-14 border-b bg-card px-4 flex items-center justify-between">
      <div className="text-sm text-muted-foreground">{new Date().toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}</div>
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="icon" className="relative" aria-label="Notifikasi" onClick={() => router.push('/notifikasi')}>
          <Bell className="h-4 w-4" />
          {unread > 0 && (
            <Badge variant="destructive" className="absolute -top-1 -right-1 h-5 min-w-5 px-1 rounded-full">{unread}</Badge>
          )}
        </Button>
        {user && (
          <div className="hidden sm:block text-right">
            <div className="text-sm font-medium leading-tight">{user.nama}</div>
            <div className="text-xs text-muted-foreground leading-tight">{user.roles.join(', ')}</div>
          </div>
        )}
        <Button variant="outline" size="sm" onClick={logout}>
          <LogOut className="h-4 w-4 mr-1" /> Keluar
        </Button>
      </div>
    </header>
  );
}
