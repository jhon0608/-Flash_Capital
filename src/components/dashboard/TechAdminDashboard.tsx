'use client';

import { useState } from 'react';
import { 
  Code, 
  Server, 
  Database, 
  Shield, 
  Activity,
  AlertCircle,
  CheckCircle,
  Zap,
  Monitor,
  Cpu
} from 'lucide-react';

export function TechAdminDashboard() {
  const [systemStats] = useState({
    uptime: '99.98%',
    apiCalls: 1250000,
    activeUsers: 487,
    serverLoad: 23.5
  });

  const [apiStatus] = useState([
    { name: 'Market Data API', status: 'online', latency: 45, calls: 125000 },
    { name: 'Authentication API', status: 'online', latency: 12, calls: 89000 },
    { name: 'Trading API', status: 'online', latency: 78, calls: 67000 },
    { name: 'Notification API', status: 'warning', latency: 156, calls: 34000 },
  ]);

  const [recentLogs] = useState([
    { time: '14:32:15', level: 'INFO', message: 'Usuario omar@flashcapital.com autenticado exitosamente' },
    { time: '14:31:45', level: 'WARNING', message: 'API de notificaciones con latencia alta (156ms)' },
    { time: '14:30:22', level: 'INFO', message: 'Backup de base de datos completado' },
    { time: '14:29:18', level: 'ERROR', message: 'Fallo temporal en conexión con proveedor de datos' },
  ]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white flex items-center">
            <Code className="w-8 h-8 text-purple-500 mr-3" />
            Panel Técnico
          </h1>
          <p className="text-gray-400 mt-2">
            Administración de sistemas - Omar Sosa Jr., CTO
          </p>
        </div>
        <div className="flex items-center space-x-4">
          <div className="text-right">
            <p className="text-sm text-gray-400">Uptime del Sistema</p>
            <p className="text-2xl font-bold text-green-400">{systemStats.uptime}</p>
          </div>
        </div>
      </div>

      {/* System Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="card-glass p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Uptime del Sistema</p>
              <p className="text-2xl font-bold text-green-400">{systemStats.uptime}</p>
            </div>
            <CheckCircle className="w-8 h-8 text-green-400" />
          </div>
        </div>

        <div className="card-glass p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Llamadas API (24h)</p>
              <p className="text-2xl font-bold text-white">{systemStats.apiCalls.toLocaleString()}</p>
            </div>
            <Activity className="w-8 h-8 text-blue-400" />
          </div>
        </div>

        <div className="card-glass p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Usuarios Activos</p>
              <p className="text-2xl font-bold text-white">{systemStats.activeUsers}</p>
            </div>
            <Monitor className="w-8 h-8 text-amber-400" />
          </div>
        </div>

        <div className="card-glass p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Carga del Servidor</p>
              <p className="text-2xl font-bold text-white">{systemStats.serverLoad}%</p>
            </div>
            <Cpu className="w-8 h-8 text-purple-400" />
          </div>
        </div>
      </div>

      {/* API Status */}
      <div className="grid lg:grid-cols-2 gap-6">
        <div className="card-glass p-6">
          <h3 className="text-xl font-bold text-white mb-6">Estado de APIs</h3>
          <div className="space-y-4">
            {apiStatus.map((api, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-slate-800 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className={`w-3 h-3 rounded-full ${
                    api.status === 'online' ? 'bg-green-400' :
                    api.status === 'warning' ? 'bg-yellow-400' : 'bg-red-400'
                  }`}></div>
                  <div>
                    <p className="text-white font-medium">{api.name}</p>
                    <p className="text-gray-400 text-sm">{api.calls.toLocaleString()} llamadas</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className={`font-bold ${
                    api.latency < 50 ? 'text-green-400' :
                    api.latency < 100 ? 'text-yellow-400' : 'text-red-400'
                  }`}>
                    {api.latency}ms
                  </p>
                  <p className="text-gray-400 text-sm capitalize">{api.status}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card-glass p-6">
          <h3 className="text-xl font-bold text-white mb-6">Logs del Sistema</h3>
          <div className="space-y-3 max-h-64 overflow-y-auto">
            {recentLogs.map((log, index) => (
              <div key={index} className="flex items-start space-x-3 p-3 bg-slate-800 rounded-lg">
                <div className={`w-2 h-2 rounded-full mt-2 ${
                  log.level === 'INFO' ? 'bg-blue-400' :
                  log.level === 'WARNING' ? 'bg-yellow-400' : 'bg-red-400'
                }`}></div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className={`text-xs font-medium ${
                      log.level === 'INFO' ? 'text-blue-400' :
                      log.level === 'WARNING' ? 'text-yellow-400' : 'text-red-400'
                    }`}>
                      {log.level}
                    </span>
                    <span className="text-gray-400 text-xs">{log.time}</span>
                  </div>
                  <p className="text-gray-300 text-sm">{log.message}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Performance Metrics */}
      <div className="card-glass p-6">
        <h3 className="text-xl font-bold text-white mb-6">Métricas de Rendimiento</h3>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="w-20 h-20 mx-auto mb-4 relative">
              <svg className="w-20 h-20 transform -rotate-90">
                <circle
                  cx="40"
                  cy="40"
                  r="30"
                  stroke="currentColor"
                  strokeWidth="8"
                  fill="transparent"
                  className="text-slate-700"
                />
                <circle
                  cx="40"
                  cy="40"
                  r="30"
                  stroke="currentColor"
                  strokeWidth="8"
                  fill="transparent"
                  strokeDasharray={`${2 * Math.PI * 30}`}
                  strokeDashoffset={`${2 * Math.PI * 30 * (1 - 0.85)}`}
                  className="text-green-400"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-xl font-bold text-white">85%</span>
              </div>
            </div>
            <p className="text-white font-medium">CPU Usage</p>
            <p className="text-gray-400 text-sm">Promedio 24h</p>
          </div>

          <div className="text-center">
            <div className="w-20 h-20 mx-auto mb-4 relative">
              <svg className="w-20 h-20 transform -rotate-90">
                <circle
                  cx="40"
                  cy="40"
                  r="30"
                  stroke="currentColor"
                  strokeWidth="8"
                  fill="transparent"
                  className="text-slate-700"
                />
                <circle
                  cx="40"
                  cy="40"
                  r="30"
                  stroke="currentColor"
                  strokeWidth="8"
                  fill="transparent"
                  strokeDasharray={`${2 * Math.PI * 30}`}
                  strokeDashoffset={`${2 * Math.PI * 30 * (1 - 0.62)}`}
                  className="text-blue-400"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-xl font-bold text-white">62%</span>
              </div>
            </div>
            <p className="text-white font-medium">Memory</p>
            <p className="text-gray-400 text-sm">8.2GB / 16GB</p>
          </div>

          <div className="text-center">
            <div className="w-20 h-20 mx-auto mb-4 relative">
              <svg className="w-20 h-20 transform -rotate-90">
                <circle
                  cx="40"
                  cy="40"
                  r="30"
                  stroke="currentColor"
                  strokeWidth="8"
                  fill="transparent"
                  className="text-slate-700"
                />
                <circle
                  cx="40"
                  cy="40"
                  r="30"
                  stroke="currentColor"
                  strokeWidth="8"
                  fill="transparent"
                  strokeDasharray={`${2 * Math.PI * 30}`}
                  strokeDashoffset={`${2 * Math.PI * 30 * (1 - 0.34)}`}
                  className="text-purple-400"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-xl font-bold text-white">34%</span>
              </div>
            </div>
            <p className="text-white font-medium">Storage</p>
            <p className="text-gray-400 text-sm">340GB / 1TB</p>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid md:grid-cols-4 gap-6">
        <button className="card-glass p-6 hover:bg-white/10 transition-colors text-left">
          <Database className="w-8 h-8 text-green-400 mb-4" />
          <h4 className="text-white font-semibold mb-2">Base de Datos</h4>
          <p className="text-gray-400 text-sm">Gestionar backups</p>
        </button>

        <button className="card-glass p-6 hover:bg-white/10 transition-colors text-left">
          <Shield className="w-8 h-8 text-blue-400 mb-4" />
          <h4 className="text-white font-semibold mb-2">Seguridad</h4>
          <p className="text-gray-400 text-sm">Configurar firewall</p>
        </button>

        <button className="card-glass p-6 hover:bg-white/10 transition-colors text-left">
          <Server className="w-8 h-8 text-purple-400 mb-4" />
          <h4 className="text-white font-semibold mb-2">Servidores</h4>
          <p className="text-gray-400 text-sm">Monitorear estado</p>
        </button>

        <button className="card-glass p-6 hover:bg-white/10 transition-colors text-left">
          <Zap className="w-8 h-8 text-yellow-400 mb-4" />
          <h4 className="text-white font-semibold mb-2">Optimización</h4>
          <p className="text-gray-400 text-sm">Mejorar rendimiento</p>
        </button>
      </div>
    </div>
  );
}
