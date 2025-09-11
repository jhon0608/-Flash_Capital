'use client';

import { useState } from 'react';
import { 
  PieChart, 
  TrendingUp, 
  BarChart3, 
  DollarSign, 
  Target,
  AlertTriangle,
  CheckCircle,
  Activity
} from 'lucide-react';

export function FundManagerDashboard() {
  const [portfolioData] = useState({
    totalValue: 2500000,
    dailyChange: 45000,
    dailyChangePercent: 1.8,
    positions: [
      { symbol: 'AAPL', name: 'Apple Inc.', value: 450000, change: 2.3, allocation: 18 },
      { symbol: 'BTC', name: 'Bitcoin', value: 625000, change: 3.1, allocation: 25 },
      { symbol: 'GOOGL', name: 'Alphabet', value: 380000, change: -0.8, allocation: 15.2 },
      { symbol: 'TSLA', name: 'Tesla', value: 320000, change: 4.2, allocation: 12.8 },
      { symbol: 'ETH', name: 'Ethereum', value: 275000, change: 2.8, allocation: 11 },
    ]
  });

  const [riskMetrics] = useState({
    sharpeRatio: 2.34,
    maxDrawdown: -8.2,
    volatility: 12.5,
    beta: 0.85
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white flex items-center">
            <PieChart className="w-8 h-8 text-blue-500 mr-3" />
            Gestión de Portafolio
          </h1>
          <p className="text-gray-400 mt-2">
            Panel de control financiero - Carlos Cueva, Fund Manager
          </p>
        </div>
        <div className="flex items-center space-x-4">
          <div className="text-right">
            <p className="text-sm text-gray-400">Rendimiento Hoy</p>
            <p className="text-2xl font-bold text-green-400">
              +${portfolioData.dailyChange.toLocaleString()} ({portfolioData.dailyChangePercent}%)
            </p>
          </div>
        </div>
      </div>

      {/* Portfolio Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="card-glass p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Valor Total</p>
              <p className="text-2xl font-bold text-white">
                ${portfolioData.totalValue.toLocaleString()}
              </p>
            </div>
            <DollarSign className="w-8 h-8 text-green-400" />
          </div>
        </div>

        <div className="card-glass p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Sharpe Ratio</p>
              <p className="text-2xl font-bold text-white">{riskMetrics.sharpeRatio}</p>
            </div>
            <Target className="w-8 h-8 text-blue-400" />
          </div>
        </div>

        <div className="card-glass p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Volatilidad</p>
              <p className="text-2xl font-bold text-white">{riskMetrics.volatility}%</p>
            </div>
            <Activity className="w-8 h-8 text-yellow-400" />
          </div>
        </div>

        <div className="card-glass p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Max Drawdown</p>
              <p className="text-2xl font-bold text-red-400">{riskMetrics.maxDrawdown}%</p>
            </div>
            <AlertTriangle className="w-8 h-8 text-red-400" />
          </div>
        </div>
      </div>

      {/* Portfolio Allocation */}
      <div className="grid lg:grid-cols-2 gap-6">
        <div className="card-glass p-6">
          <h3 className="text-xl font-bold text-white mb-6">Distribución del Portafolio</h3>
          <div className="space-y-4">
            {portfolioData.positions.map((position, index) => (
              <div key={index} className="space-y-2">
                <div className="flex justify-between items-center">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                      <span className="text-white text-xs font-bold">
                        {position.symbol.substring(0, 2)}
                      </span>
                    </div>
                    <div>
                      <p className="text-white font-medium">{position.symbol}</p>
                      <p className="text-gray-400 text-sm">{position.name}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-white font-bold">${position.value.toLocaleString()}</p>
                    <p className={`text-sm ${position.change >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                      {position.change >= 0 ? '+' : ''}{position.change}%
                    </p>
                  </div>
                </div>
                <div className="w-full bg-slate-700 rounded-full h-2">
                  <div 
                    className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full"
                    style={{ width: `${position.allocation}%` }}
                  ></div>
                </div>
                <p className="text-gray-400 text-sm">{position.allocation}% del portafolio</p>
              </div>
            ))}
          </div>
        </div>

        <div className="card-glass p-6">
          <h3 className="text-xl font-bold text-white mb-6">Análisis de Riesgo</h3>
          <div className="space-y-6">
            <div className="flex items-center justify-between p-4 bg-slate-800 rounded-lg">
              <div className="flex items-center space-x-3">
                <CheckCircle className="w-6 h-6 text-green-400" />
                <div>
                  <p className="text-white font-medium">Diversificación</p>
                  <p className="text-gray-400 text-sm">Excelente distribución</p>
                </div>
              </div>
              <span className="text-green-400 font-bold">95%</span>
            </div>

            <div className="flex items-center justify-between p-4 bg-slate-800 rounded-lg">
              <div className="flex items-center space-x-3">
                <AlertTriangle className="w-6 h-6 text-yellow-400" />
                <div>
                  <p className="text-white font-medium">Exposición Crypto</p>
                  <p className="text-gray-400 text-sm">Moderadamente alta</p>
                </div>
              </div>
              <span className="text-yellow-400 font-bold">36%</span>
            </div>

            <div className="flex items-center justify-between p-4 bg-slate-800 rounded-lg">
              <div className="flex items-center space-x-3">
                <CheckCircle className="w-6 h-6 text-green-400" />
                <div>
                  <p className="text-white font-medium">Liquidez</p>
                  <p className="text-gray-400 text-sm">Alta disponibilidad</p>
                </div>
              </div>
              <span className="text-green-400 font-bold">88%</span>
            </div>
          </div>
        </div>
      </div>

      {/* Performance Chart */}
      <div className="card-glass p-6">
        <h3 className="text-xl font-bold text-white mb-6">Rendimiento vs Benchmark</h3>
        <div className="h-64 bg-slate-800 rounded-lg p-4 relative overflow-hidden">
          <div className="absolute inset-0 flex items-end justify-around p-4">
            {[...Array(30)].map((_, i) => {
              const height = Math.random() * 60 + 20;
              const benchmarkHeight = Math.random() * 50 + 15;
              return (
                <div key={i} className="flex flex-col items-center space-y-1">
                  <div 
                    className="w-2 bg-blue-400 rounded-sm"
                    style={{ height: `${height}%` }}
                  ></div>
                  <div 
                    className="w-2 bg-gray-500 rounded-sm"
                    style={{ height: `${benchmarkHeight}%` }}
                  ></div>
                </div>
              );
            })}
          </div>
          
          <div className="absolute top-4 left-4 flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-blue-400 rounded-full"></div>
              <span className="text-gray-300 text-sm">Flash Capital</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-gray-500 rounded-full"></div>
              <span className="text-gray-300 text-sm">S&P 500</span>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid md:grid-cols-4 gap-6">
        <button className="card-glass p-6 hover:bg-white/10 transition-colors text-left">
          <TrendingUp className="w-8 h-8 text-green-400 mb-4" />
          <h4 className="text-white font-semibold mb-2">Rebalancear</h4>
          <p className="text-gray-400 text-sm">Ajustar asignaciones</p>
        </button>

        <button className="card-glass p-6 hover:bg-white/10 transition-colors text-left">
          <BarChart3 className="w-8 h-8 text-blue-400 mb-4" />
          <h4 className="text-white font-semibold mb-2">Análisis</h4>
          <p className="text-gray-400 text-sm">Reportes detallados</p>
        </button>

        <button className="card-glass p-6 hover:bg-white/10 transition-colors text-left">
          <AlertTriangle className="w-8 h-8 text-yellow-400 mb-4" />
          <h4 className="text-white font-semibold mb-2">Alertas</h4>
          <p className="text-gray-400 text-sm">Gestionar riesgos</p>
        </button>

        <button className="card-glass p-6 hover:bg-white/10 transition-colors text-left">
          <Target className="w-8 h-8 text-purple-400 mb-4" />
          <h4 className="text-white font-semibold mb-2">Objetivos</h4>
          <p className="text-gray-400 text-sm">Metas de rendimiento</p>
        </button>
      </div>
    </div>
  );
}
