import { DashboardGuard } from '@/components/layout/DashboardGuard';
import { Navbar } from '@/components/layout/Navbar';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <DashboardGuard>
      <div className="flex min-h-screen flex-col bg-gray-50">
        <Navbar />
        <div className="flex-1 p-6">{children}</div>
      </div>
    </DashboardGuard>
  );
}
