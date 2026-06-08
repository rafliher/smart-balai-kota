import { Sidebar } from '@/components/layout/sidebar';
import { Topbar } from '@/components/layout/topbar';
import { RoleGate } from '@/components/layout/role-gate';

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <RoleGate>
      <div className="min-h-screen flex">
        <Sidebar />
        <div className="flex-1 flex flex-col min-w-0">
          <Topbar />
          <main className="flex-1 p-4 md:p-6 overflow-x-hidden">{children}</main>
        </div>
      </div>
    </RoleGate>
  );
}
