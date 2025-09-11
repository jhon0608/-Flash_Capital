'use client';

import { useState } from 'react';
import { signIn, getSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { TrendingUp, Mail, Lock, Eye, EyeOff, AlertCircle } from 'lucide-react';

export default function SignInPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const result = await signIn('credentials', {
        email,
        password,
        redirect: false,
      });

      if (result?.error) {
        setError('Credenciales inválidas');
      } else {
        // Obtener la sesión actualizada
        const session = await getSession();
        if (session) {
          router.push('/dashboard');
        }
      }
    } catch (error) {
      setError('Error al iniciar sesión');
    } finally {
      setLoading(false);
    }
  };

  const adminCredentials = [
    { name: 'Omar Sosa (CEO)', email: 'omar@flashcapital.com', role: 'ADMIN' },
    { name: 'Carlos Cueva (Fund Manager)', email: 'carlos@flashcapital.com', role: 'FUND_MANAGER' },
    { name: 'Omar Sosa Jr. (CTO)', email: 'omar.jr@flashcapital.com', role: 'TECH_ADMIN' },
  ];

  const quickLogin = (email: string) => {
    setEmail(email);
    setPassword('FlashCapital2025!');
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4">
      <div className="max-w-md w-full space-y-8">
        {/* Logo */}
        <div className="text-center">
          <div className="flex items-center justify-center space-x-2 mb-6">
            <div className="w-12 h-12 bg-gradient-to-r from-amber-500 to-orange-500 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gradient font-display">Flash Capital</h1>
              <p className="text-xs text-gray-400">Investment Fund</p>
            </div>
          </div>
          <h2 className="text-3xl font-bold text-white">Iniciar Sesión</h2>
          <p className="text-gray-400 mt-2">Accede a tu panel de administración</p>
        </div>

        {/* Quick Login for Admins */}
        <div className="card-glass p-6">
          <h3 className="text-white font-semibold mb-4">Acceso Rápido - Administradores</h3>
          <div className="space-y-3">
            {adminCredentials.map((admin, index) => (
              <button
                key={index}
                onClick={() => quickLogin(admin.email)}
                className="w-full p-3 bg-slate-800 hover:bg-slate-700 rounded-lg text-left transition-colors"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                    <span className="text-white text-xs font-bold">
                      {admin.name.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <p className="text-white font-medium text-sm">{admin.name}</p>
                    <p className="text-gray-400 text-xs">{admin.email}</p>
                  </div>
                </div>
              </button>
            ))}
          </div>
          <p className="text-gray-400 text-xs mt-3">
            Contraseña para todos: <code className="bg-slate-800 px-2 py-1 rounded">FlashCapital2025!</code>
          </p>
        </div>

        {/* Login Form */}
        <div className="card-glass p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <div className="flex items-center space-x-2 p-4 bg-red-500/20 border border-red-500/30 rounded-lg">
                <AlertCircle className="w-5 h-5 text-red-400" />
                <span className="text-red-400 text-sm">{error}</span>
              </div>
            )}

            <div>
              <label className="block text-white font-semibold mb-2">Email</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-amber-400 transition-colors"
                  placeholder="tu@email.com"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-white font-semibold mb-2">Contraseña</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-12 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-amber-400 transition-colors"
                  placeholder="Tu contraseña"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <div className="flex items-center justify-center space-x-2">
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                  <span>Iniciando sesión...</span>
                </div>
              ) : (
                'Iniciar Sesión'
              )}
            </button>
          </form>

          <div className="mt-6 text-center">
            <a href="/" className="text-amber-400 hover:text-amber-300 text-sm">
              ← Volver al inicio
            </a>
          </div>
        </div>

        {/* Info */}
        <div className="text-center text-gray-400 text-sm">
          <p>¿No tienes cuenta? Contacta con el administrador</p>
        </div>
      </div>
    </div>
  );
}
