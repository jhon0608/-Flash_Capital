'use client';

import React, { useState, useEffect } from 'react';
import { TrendingUp, DollarSign, BarChart3, Shield, ArrowRight, Play } from 'lucide-react';

export function HeroSection() {
  const [currentStat, setCurrentStat] = useState(0);
  
  const stats = [
    { value: '$2.5M+', label: 'Capital Administrado', icon: DollarSign },
    { value: '127%', label: 'Rendimiento Anual', icon: TrendingUp },
    { value: '500+', label: 'Inversores Activos', icon: BarChart3 },
    { value: '99.8%', label: 'Tasa de Éxito', icon: Shield },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStat((prev) => (prev + 1) % stats.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [stats.length]);

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background abstracto animado */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800">
        <div className="absolute inset-0 opacity-20">
          <div className="w-full h-full bg-gradient-to-br from-amber-500/5 via-transparent to-orange-500/5"></div>
        </div>
        
        {/* Líneas animadas de datos financieros */}
        <div className="absolute top-20 left-10 w-64 h-32 opacity-20">
          <svg className="w-full h-full animate-pulse-slow">
            <path d="M0,60 Q30,20 60,40 T120,30 T180,50 T240,20" stroke="#fbbf24" strokeWidth="2" fill="none" />
            <path d="M0,80 Q40,40 80,60 T160,50 T240,40" stroke="#f59e0b" strokeWidth="1.5" fill="none" />
          </svg>
        </div>
        
        <div className="absolute bottom-20 right-10 w-48 h-24 opacity-20">
          <svg className="w-full h-full animate-float">
            <path d="M0,40 Q60,10 120,30 T240,20" stroke="#d97706" strokeWidth="2" fill="none" />
          </svg>
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="animate-slide-up">
          {/* Badge */}
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-sm font-medium mb-8">
            <TrendingUp className="w-4 h-4 mr-2" />
            El Mejor Fondo de Inversiones del Mundo
          </div>

          {/* Título principal */}
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold font-display mb-6">
            <span className="text-white">Flash</span>
            <span className="text-gradient"> Capital</span>
          </h1>

          {/* Subtítulo */}
          <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-4xl mx-auto leading-relaxed">
            Inversiones reales, rendimientos excepcionales. Administrado por 
            <span className="text-amber-400 font-semibold"> Omar Sosa</span>, 
            <span className="text-amber-400 font-semibold"> Carlos Cueva</span> y 
            <span className="text-amber-400 font-semibold"> Omar Sosa Jr.</span>
          </p>

          {/* Estadísticas rotativas */}
          <div className="mb-12">
            <div className="card-glass p-6 max-w-md mx-auto">
              <div className="flex items-center justify-center space-x-4">
                <div className="p-3 bg-amber-500/20 rounded-full">
                  {React.createElement(stats[currentStat].icon, { 
                    className: "w-6 h-6 text-amber-400" 
                  })}
                </div>
                <div className="text-left">
                  <div className="text-3xl font-bold text-white">
                    {stats[currentStat].value}
                  </div>
                  <div className="text-gray-400 text-sm">
                    {stats[currentStat].label}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Botones de acción */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
            <button className="btn-primary group">
              Comenzar a Invertir
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </button>
            
            <button className="btn-secondary group">
              <Play className="w-5 h-5 mr-2" />
              Ver Presentación
            </button>
          </div>

          {/* Indicadores de confianza */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-2xl md:text-3xl font-bold text-white mb-1">
                  {stat.value}
                </div>
                <div className="text-gray-400 text-sm">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
        <div className="animate-bounce">
          <div className="w-6 h-10 border-2 border-amber-400 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-amber-400 rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
