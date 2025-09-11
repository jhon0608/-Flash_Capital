'use client';

import { useSession } from 'next-auth/react';
import { redirect } from 'next/navigation';
import { DashboardLayout } from '@/components/dashboard/DashboardLayout';
import { AdminDashboard } from '@/components/dashboard/AdminDashboard';
import { FundManagerDashboard } from '@/components/dashboard/FundManagerDashboard';
import { TechAdminDashboard } from '@/components/dashboard/TechAdminDashboard';
import { InvestorDashboard } from '@/components/dashboard/InvestorDashboard';

export default function DashboardPage() {
  const { data: session, status } = useSession();

  if (status === 'loading') {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-amber-500"></div>
      </div>
    );
  }

  if (!session) {
    redirect('/auth/signin');
  }

  const renderDashboard = () => {
    switch (session.user.role) {
      case 'ADMIN':
        return <AdminDashboard />;
      case 'FUND_MANAGER':
        return <FundManagerDashboard />;
      case 'TECH_ADMIN':
        return <TechAdminDashboard />;
      case 'INVESTOR':
        return <InvestorDashboard />;
      default:
        return <InvestorDashboard />;
    }
  };

  return (
    <DashboardLayout>
      {renderDashboard()}
    </DashboardLayout>
  );
}
