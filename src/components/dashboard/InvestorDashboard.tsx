'use client';

import { useState } from 'react';
import { 
  TrendingUp, 
  DollarSign, 
  PieChart, 
  ArrowUpRight, 
  ArrowDownRight,
  Calendar,
  Target,
  BookOpen
} from 'lucide-react';

export function InvestorDashboard() {
  const [investmentData] = useState({
    totalInvestment: 50000,
    currentValue: 63750,
    totalReturns: 13750,
    returnPercentage: 27.5,
    monthlyReturn: 2.3
  });

  const [transactions] = useState([
    { id: 1, type: 'deposit', amount: 50000, date: '2024-01-15', status: 'completed' },
    { id: 2, type: 'profit', amount: 5250, date: '2024-02-15', status: 'completed' },
    { id: 3, type: 'profit', amount: 4800, date: '2024-03-15', status: 'completed' },
    { id: 4, type: 'profit', amount: 3700, date: '2024-04-15', status: 'completed' },
  ]);

  const [courses] = useState([
    { title: 'Fundamentos del Trading', progress: 85, completed: false },
    { title: 'Análisis Técnico Avanzado', progress: 45, completed: false },
    { title: 'Gestión de Riesgos', progress: 100, completed: true },
  ]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white flex items-center">
            <TrendingUp className="w-8 h-8 text-green-500 mr-3" />
            Mi Inversión
          </h1>
          <p className="text-gray-400 mt-2">
            Panel de inversor - Seguimiento de tu portafolio
          </p>
        </div>
        <div className="flex items-center space-x-4">
          <div className="text-right">
            <p className="text-sm text-gray-400">Rendimiento Total</p>
            <p className="text-2xl font-bold text-green-400">
              +{investmentData.returnPercentage}%
            </p>
          </div>
        </div>
      </div>

      {/* Investment Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="card-glass p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Inversión Inicial</p>
              <p className="text-2xl font-bold text-white">
                ${investmentData.totalInvestment.toLocaleString()}
              </p>
            </div>
            <DollarSign className="w-8 h-8 text-blue-400" />
          </div>
        </div>

        <div className="card-glass p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Valor Actual</p>
              <p className="text-2xl font-bold text-white">
                ${investmentData.currentValue.toLocaleString()}
              </p>
            </div>
            <TrendingUp className="w-8 h-8 text-green-400" />
          </div>
        </div>

        <div className="card-glass p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Ganancias Totales</p>
              <p className="text-2xl font-bold text-green-400">
                +${investmentData.totalReturns.toLocaleString()}
              </p>
            </div>
            <ArrowUpRight className="w-8 h-8 text-green-400" />
          </div>
        </div>

        <div className="card-glass p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Rendimiento Mensual</p>
              <p className="text-2xl font-bold text-amber-400">
                +{investmentData.monthlyReturn}%
              </p>
            </div>
            <Target className="w-8 h-8 text-amber-400" />
          </div>
        </div>
      </div>

      {/* Performance Chart */}
      <div className="card-glass p-6">
        <h3 className="text-xl font-bold text-white mb-6">Evolución de tu Inversión</h3>
        <div className="h-64 bg-slate-800 rounded-lg p-4 relative overflow-hidden">
          <div className="absolute inset-0 flex items-end justify-around p-4">
            {[50000, 52500, 55200, 58100, 59800, 61200, 63750].map((value, i) => {
              const height = ((value - 50000) / 13750) * 80 + 20;
              return (
                <div key={i} className="flex flex-col items-center">
                  <div 
                    className="w-6 bg-gradient-to-t from-green-600 to-green-400 rounded-sm"
                    style={{ height: `${height}%` }}
                  ></div>
                  <span className="text-xs text-gray-400 mt-2">
                    {new Date(2024, i + 1).toLocaleDateString('es-ES', { month: 'short' })}
                  </span>
                </div>
              );
            })}
          </div>
          
          {/* Trend Line */}
          <svg className="absolute inset-0 w-full h-full">
            <path 
              d="M40,200 Q100,180 160,160 Q220,140 280,120 Q340,100 400,80" 
              stroke="#10b981" 
              strokeWidth="3" 
              fill="none"
              className="animate-pulse-slow"
            />
          </svg>

          <div className="absolute top-4 right-4 bg-slate-900/80 rounded-lg p-3">
            <p className="text-green-400 font-bold text-lg">
              ${investmentData.currentValue.toLocaleString()}
            </p>
            <p className="text-gray-400 text-sm">Valor actual</p>
          </div>
        </div>
      </div>

      {/* Transactions and Courses */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Recent Transactions */}
        <div className="card-glass p-6">
          <h3 className="text-xl font-bold text-white mb-6">Transacciones Recientes</h3>
          <div className="space-y-4">
            {transactions.map((transaction) => (
              <div key={transaction.id} className="flex items-center justify-between p-4 bg-slate-800 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    transaction.type === 'deposit' ? 'bg-blue-500/20' : 'bg-green-500/20'
                  }`}>
                    {transaction.type === 'deposit' ? 
                      <ArrowDownRight className="w-5 h-5 text-blue-400" /> :
                      <ArrowUpRight className="w-5 h-5 text-green-400" />
                    }
                  </div>
                  <div>
                    <p className="text-white font-medium capitalize">
                      {transaction.type === 'deposit' ? 'Depósito' : 'Ganancia'}
                    </p>
                    <p className="text-gray-400 text-sm">
                      {new Date(transaction.date).toLocaleDateString('es-ES')}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className={`font-bold ${
                    transaction.type === 'deposit' ? 'text-blue-400' : 'text-green-400'
                  }`}>
                    +${transaction.amount.toLocaleString()}
                  </p>
                  <p className="text-gray-400 text-sm capitalize">{transaction.status}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Course Progress */}
        <div className="card-glass p-6">
          <h3 className="text-xl font-bold text-white mb-6">Progreso en Cursos</h3>
          <div className="space-y-4">
            {courses.map((course, index) => (
              <div key={index} className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <BookOpen className="w-5 h-5 text-blue-400" />
                    <div>
                      <p className="text-white font-medium">{course.title}</p>
                      <p className="text-gray-400 text-sm">
                        {course.completed ? 'Completado' : 'En progreso'}
                      </p>
                    </div>
                  </div>
                  <span className={`font-bold ${
                    course.completed ? 'text-green-400' : 'text-blue-400'
                  }`}>
                    {course.progress}%
                  </span>
                </div>
                <div className="w-full bg-slate-700 rounded-full h-2">
                  <div 
                    className={`h-2 rounded-full ${
                      course.completed ? 'bg-green-400' : 'bg-blue-400'
                    }`}
                    style={{ width: `${course.progress}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Investment Goals */}
      <div className="card-glass p-6">
        <h3 className="text-xl font-bold text-white mb-6">Objetivos de Inversión</h3>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="text-center p-6 bg-slate-800 rounded-lg">
            <Target className="w-12 h-12 text-amber-400 mx-auto mb-4" />
            <h4 className="text-white font-semibold mb-2">Meta a 1 Año</h4>
            <p className="text-2xl font-bold text-amber-400 mb-2">$75,000</p>
            <p className="text-gray-400 text-sm">Progreso: 85%</p>
            <div className="w-full bg-slate-700 rounded-full h-2 mt-3">
              <div className="bg-amber-400 h-2 rounded-full" style={{ width: '85%' }}></div>
            </div>
          </div>

          <div className="text-center p-6 bg-slate-800 rounded-lg">
            <Calendar className="w-12 h-12 text-blue-400 mx-auto mb-4" />
            <h4 className="text-white font-semibold mb-2">Próximo Pago</h4>
            <p className="text-2xl font-bold text-blue-400 mb-2">15 Dic</p>
            <p className="text-gray-400 text-sm">Ganancia estimada: $1,200</p>
          </div>

          <div className="text-center p-6 bg-slate-800 rounded-lg">
            <PieChart className="w-12 h-12 text-purple-400 mx-auto mb-4" />
            <h4 className="text-white font-semibold mb-2">Diversificación</h4>
            <p className="text-2xl font-bold text-purple-400 mb-2">Óptima</p>
            <p className="text-gray-400 text-sm">Riesgo balanceado</p>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid md:grid-cols-3 gap-6">
        <button className="card-glass p-6 hover:bg-white/10 transition-colors text-left">
          <DollarSign className="w-8 h-8 text-green-400 mb-4" />
          <h4 className="text-white font-semibold mb-2">Invertir Más</h4>
          <p className="text-gray-400 text-sm">Aumentar tu inversión</p>
        </button>

        <button className="card-glass p-6 hover:bg-white/10 transition-colors text-left">
          <BookOpen className="w-8 h-8 text-blue-400 mb-4" />
          <h4 className="text-white font-semibold mb-2">Continuar Curso</h4>
          <p className="text-gray-400 text-sm">Seguir aprendiendo</p>
        </button>

        <button className="card-glass p-6 hover:bg-white/10 transition-colors text-left">
          <TrendingUp className="w-8 h-8 text-purple-400 mb-4" />
          <h4 className="text-white font-semibold mb-2">Ver Reportes</h4>
          <p className="text-gray-400 text-sm">Análisis detallado</p>
        </button>
      </div>
    </div>
  );
}
