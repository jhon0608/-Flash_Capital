'use client';

import { useState, useEffect } from 'react';
import { 
  TrendingUp, 
  Users, 
  DollarSign, 
  PieChart, 
  ArrowUpRight, 
  ArrowDownRight,
  Crown,
  Shield,
  Target
} from 'lucide-react';

export function AdminDashboard() {
  const [stats, setStats] = useState({
    totalValue: 2500000,
    totalInvestors: 487,
    monthlyReturn: 12.7,
    activeInvestments: 156
  });

  const [recentActivity, setRecentActivity] = useState([
    { id: 1, type: 'investment', user: 'María González', amount: 50000, time: '2 horas' },
    { id: 2, type: 'withdrawal', user: 'Carlos Mendoza', amount: 25000, time: '4 horas' },
    { id: 3, type: 'profit', user: 'Ana Rodríguez', amount: 8500, time: '6 horas' },
    { id: 4, type: 'investment', user: 'Luis Pérez', amount: 75000, time: '8 horas' },
  ]);

  const [topInvestors, setTopInvestors] = useState([
    { name: 'María González', investment: 250000, returns: 87500 },
    { name: 'Carlos Mendoza', investment: 180000, returns: 63000 },
    { name: 'Ana Rodríguez', investment: 150000, returns: 52500 },
    { name: 'Luis Pérez', investment: 120000, returns: 42000 },
  ]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white flex items-center">
            <Crown className="w-8 h-8 text-amber-500 mr-3" />
            Panel de Administración
          </h1>
          <p className="text-gray-400 mt-2">
            Vista completa del fondo Flash Capital - Omar Sosa, CEO
          </p>
        </div>
        <div className="flex items-center space-x-4">
          <div className="text-right">
            <p className="text-sm text-gray-400">Capital Total</p>
            <p className="text-2xl font-bold text-green-400">
              ${stats.totalValue.toLocaleString()}
            </p>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="card-glass p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Valor Total del Fondo</p>
              <p className="text-2xl font-bold text-white">
                ${stats.totalValue.toLocaleString()}
              </p>
              <div className="flex items-center mt-2">
                <ArrowUpRight className="w-4 h-4 text-green-400 mr-1" />
                <span className="text-green-400 text-sm">+15.2% este mes</span>
              </div>
            </div>
            <div className="w-12 h-12 bg-green-500/20 rounded-full flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-green-400" />
            </div>
          </div>
        </div>

        <div className="card-glass p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Total Inversores</p>
              <p className="text-2xl font-bold text-white">{stats.totalInvestors}</p>
              <div className="flex items-center mt-2">
                <ArrowUpRight className="w-4 h-4 text-blue-400 mr-1" />
                <span className="text-blue-400 text-sm">+23 nuevos</span>
              </div>
            </div>
            <div className="w-12 h-12 bg-blue-500/20 rounded-full flex items-center justify-center">
              <Users className="w-6 h-6 text-blue-400" />
            </div>
          </div>
        </div>

        <div className="card-glass p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Rendimiento Mensual</p>
              <p className="text-2xl font-bold text-white">{stats.monthlyReturn}%</p>
              <div className="flex items-center mt-2">
                <ArrowUpRight className="w-4 h-4 text-amber-400 mr-1" />
                <span className="text-amber-400 text-sm">Objetivo: 10%</span>
              </div>
            </div>
            <div className="w-12 h-12 bg-amber-500/20 rounded-full flex items-center justify-center">
              <Target className="w-6 h-6 text-amber-400" />
            </div>
          </div>
        </div>

        <div className="card-glass p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Inversiones Activas</p>
              <p className="text-2xl font-bold text-white">{stats.activeInvestments}</p>
              <div className="flex items-center mt-2">
                <Shield className="w-4 h-4 text-purple-400 mr-1" />
                <span className="text-purple-400 text-sm">Todas seguras</span>
              </div>
            </div>
            <div className="w-12 h-12 bg-purple-500/20 rounded-full flex items-center justify-center">
              <PieChart className="w-6 h-6 text-purple-400" />
            </div>
          </div>
        </div>
      </div>

      {/* Charts and Activity */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Performance Chart */}
        <div className="card-glass p-6">
          <h3 className="text-xl font-bold text-white mb-6">Rendimiento del Fondo</h3>
          <div className="h-64 bg-slate-800 rounded-lg p-4 relative overflow-hidden">
            <div className="absolute inset-0 flex items-end justify-around p-4">
              {[...Array(12)].map((_, i) => {
                const height = Math.random() * 60 + 40;
                const isPositive = Math.random() > 0.2;
                return (
                  <div key={i} className="flex flex-col items-center">
                    <div 
                      className={`w-4 rounded-sm ${isPositive ? 'bg-green-400' : 'bg-red-400'}`}
                      style={{ height: `${height}%` }}
                    ></div>
                    <span className="text-xs text-gray-400 mt-2">
                      {new Date(2024, i).toLocaleDateString('es-ES', { month: 'short' })}
                    </span>
                  </div>
                );
              })}
            </div>
            
            {/* Trend Line */}
            <svg className="absolute inset-0 w-full h-full">
              <path 
                d="M20,180 Q100,140 180,100 T340,80" 
                stroke="#fbbf24" 
                strokeWidth="3" 
                fill="none"
                className="animate-pulse-slow"
              />
            </svg>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="card-glass p-6">
          <h3 className="text-xl font-bold text-white mb-6">Actividad Reciente</h3>
          <div className="space-y-4">
            {recentActivity.map((activity) => (
              <div key={activity.id} className="flex items-center justify-between p-4 bg-slate-800 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    activity.type === 'investment' ? 'bg-green-500/20' :
                    activity.type === 'withdrawal' ? 'bg-red-500/20' : 'bg-blue-500/20'
                  }`}>
                    {activity.type === 'investment' && <ArrowUpRight className="w-5 h-5 text-green-400" />}
                    {activity.type === 'withdrawal' && <ArrowDownRight className="w-5 h-5 text-red-400" />}
                    {activity.type === 'profit' && <DollarSign className="w-5 h-5 text-blue-400" />}
                  </div>
                  <div>
                    <p className="text-white font-medium">{activity.user}</p>
                    <p className="text-gray-400 text-sm capitalize">{activity.type}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className={`font-bold ${
                    activity.type === 'withdrawal' ? 'text-red-400' : 'text-green-400'
                  }`}>
                    {activity.type === 'withdrawal' ? '-' : '+'}${activity.amount.toLocaleString()}
                  </p>
                  <p className="text-gray-400 text-sm">hace {activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Top Investors */}
      <div className="card-glass p-6">
        <h3 className="text-xl font-bold text-white mb-6">Top Inversores</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-700">
                <th className="text-left text-gray-400 font-medium py-3">Inversor</th>
                <th className="text-left text-gray-400 font-medium py-3">Inversión</th>
                <th className="text-left text-gray-400 font-medium py-3">Rendimientos</th>
                <th className="text-left text-gray-400 font-medium py-3">ROI</th>
              </tr>
            </thead>
            <tbody>
              {topInvestors.map((investor, index) => (
                <tr key={index} className="border-b border-slate-800">
                  <td className="py-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                        <span className="text-white text-sm font-semibold">
                          {investor.name.charAt(0)}
                        </span>
                      </div>
                      <span className="text-white font-medium">{investor.name}</span>
                    </div>
                  </td>
                  <td className="py-4 text-white">${investor.investment.toLocaleString()}</td>
                  <td className="py-4 text-green-400">${investor.returns.toLocaleString()}</td>
                  <td className="py-4">
                    <span className="text-green-400 font-bold">
                      +{((investor.returns / investor.investment) * 100).toFixed(1)}%
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid md:grid-cols-3 gap-6">
        <button className="card-glass p-6 hover:bg-white/10 transition-colors text-left">
          <Users className="w-8 h-8 text-blue-400 mb-4" />
          <h4 className="text-white font-semibold mb-2">Gestionar Usuarios</h4>
          <p className="text-gray-400 text-sm">Administrar inversores y permisos</p>
        </button>

        <button className="card-glass p-6 hover:bg-white/10 transition-colors text-left">
          <TrendingUp className="w-8 h-8 text-green-400 mb-4" />
          <h4 className="text-white font-semibold mb-2">Reportes Financieros</h4>
          <p className="text-gray-400 text-sm">Ver análisis detallados</p>
        </button>

        <button className="card-glass p-6 hover:bg-white/10 transition-colors text-left">
          <Shield className="w-8 h-8 text-purple-400 mb-4" />
          <h4 className="text-white font-semibold mb-2">Configuración</h4>
          <p className="text-gray-400 text-sm">Ajustes del sistema</p>
        </button>
      </div>
    </div>
  );
}
