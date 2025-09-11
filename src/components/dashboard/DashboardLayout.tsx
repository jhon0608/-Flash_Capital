'use client';

import { useState } from 'react';
import { useSession, signOut } from 'next-auth/react';
import { 
  LayoutDashboard, 
  TrendingUp, 
  Users, 
  Settings, 
  LogOut, 
  Menu, 
  X,
  PieChart,
  BookOpen,
  DollarSign,
  BarChart3
} from 'lucide-react';

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export function DashboardLayout({ children }: DashboardLayoutProps) {
  const { data: session } = useSession();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const getMenuItems = () => {
    const baseItems = [
      { name: 'Dashboard', icon: LayoutDashboard, href: '/dashboard' },
    ];

    switch (session?.user.role) {
      case 'ADMIN':
        return [
          ...baseItems,
          { name: 'Gestión de Usuarios', icon: Users, href: '/dashboard/users' },
          { name: 'Rendimiento del Fondo', icon: TrendingUp, href: '/dashboard/performance' },
          { name: 'Transacciones', icon: DollarSign, href: '/dashboard/transactions' },
          { name: 'Academia', icon: BookOpen, href: '/dashboard/academy' },
          { name: 'Configuración', icon: Settings, href: '/dashboard/settings' },
        ];
      case 'FUND_MANAGER':
        return [
          ...baseItems,
          { name: 'Portafolio', icon: PieChart, href: '/dashboard/portfolio' },
          { name: 'Inversores', icon: Users, href: '/dashboard/investors' },
          { name: 'Análisis', icon: BarChart3, href: '/dashboard/analytics' },
          { name: 'Reportes', icon: TrendingUp, href: '/dashboard/reports' },
        ];
      case 'TECH_ADMIN':
        return [
          ...baseItems,
          { name: 'Sistema', icon: Settings, href: '/dashboard/system' },
          { name: 'APIs', icon: BarChart3, href: '/dashboard/apis' },
          { name: 'Usuarios', icon: Users, href: '/dashboard/users' },
          { name: 'Academia Tech', icon: BookOpen, href: '/dashboard/academy-tech' },
        ];
      default:
        return [
          ...baseItems,
          { name: 'Mi Inversión', icon: TrendingUp, href: '/dashboard/investment' },
          { name: 'Transacciones', icon: DollarSign, href: '/dashboard/transactions' },
          { name: 'Cursos', icon: BookOpen, href: '/dashboard/courses' },
        ];
    }
  };

  const menuItems = getMenuItems();

  return (
    <div className="min-h-screen bg-slate-950 flex">
      {/* Sidebar */}
      <div className={`fixed inset-y-0 left-0 z-50 w-64 bg-slate-900 transform ${
        sidebarOpen ? 'translate-x-0' : '-translate-x-full'
      } transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0`}>
        
        {/* Logo */}
        <div className="flex items-center justify-between h-16 px-6 border-b border-slate-800">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-r from-amber-500 to-orange-500 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-gradient font-display">Flash Capital</span>
          </div>
          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden text-gray-400 hover:text-white"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* User Info */}
        <div className="p-6 border-b border-slate-800">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
              <span className="text-white font-semibold text-sm">
                {session?.user.name?.charAt(0) || 'U'}
              </span>
            </div>
            <div>
              <p className="text-white font-semibold">{session?.user.name}</p>
              <p className="text-gray-400 text-sm capitalize">
                {session?.user.role?.toLowerCase().replace('_', ' ')}
              </p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 py-6 space-y-2">
          {menuItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="flex items-center space-x-3 px-4 py-3 text-gray-300 rounded-lg hover:bg-slate-800 hover:text-white transition-colors group"
            >
              <item.icon className="w-5 h-5 group-hover:text-amber-400" />
              <span>{item.name}</span>
            </a>
          ))}
        </nav>

        {/* Logout */}
        <div className="p-4 border-t border-slate-800">
          <button
            onClick={() => signOut()}
            className="flex items-center space-x-3 w-full px-4 py-3 text-gray-300 rounded-lg hover:bg-red-600/20 hover:text-red-400 transition-colors"
          >
            <LogOut className="w-5 h-5" />
            <span>Cerrar Sesión</span>
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 lg:ml-0">
        {/* Top Bar */}
        <header className="bg-slate-900 border-b border-slate-800 px-6 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden text-gray-400 hover:text-white"
            >
              <Menu className="w-6 h-6" />
            </button>
            
            <div className="flex items-center space-x-4">
              <div className="text-right">
                <p className="text-white font-semibold">Bienvenido, {session?.user.name}</p>
                <p className="text-gray-400 text-sm">
                  {new Date().toLocaleDateString('es-ES', { 
                    weekday: 'long', 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                  })}
                </p>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="p-6">
          {children}
        </main>
      </div>

      {/* Overlay for mobile */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  );
}
