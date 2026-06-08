'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { getSessionUser } from '@/lib/auth-client';

export function RoleGate({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  useEffect(() => {
    if (!getSessionUser()) router.replace('/login');
  }, [router]);
  return <>{children}</>;
}
