'use client';

import { useState, useEffect } from 'react';
import { TrendingUp, DollarSign, PieChart, BarChart3, Bitcoin, Banknote } from 'lucide-react';

export function PortfolioSection() {
  const [activeTab, setActiveTab] = useState('performance');
  const [currentPrice, setCurrentPrice] = useState(0);

  // Simulación de datos reales de mercado
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentPrice(prev => prev + (Math.random() - 0.5) * 100);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const portfolioData = {
    performance: {
      title: 'Rendimiento del Fondo',
      data: [
        { period: '1M', return: '+12.5%', color: 'text-green-400' },
        { period: '3M', return: '+34.2%', color: 'text-green-400' },
        { period: '6M', return: '+67.8%', color: 'text-green-400' },
        { period: '1Y', return: '+127.3%', color: 'text-green-400' },
        { period: '3Y', return: '+342.1%', color: 'text-green-400' },
      ]
    },
    assets: {
      title: 'Distribución de Activos',
      data: [
        { name: 'Acciones Tech', percentage: 35, value: '$875K', color: 'bg-blue-500' },
        { name: 'Criptomonedas', percentage: 25, value: '$625K', color: 'bg-orange-500' },
        { name: 'Forex', percentage: 20, value: '$500K', color: 'bg-green-500' },
        { name: 'Commodities', percentage: 15, value: '$375K', color: 'bg-yellow-500' },
        { name: 'Bonos', percentage: 5, value: '$125K', color: 'bg-purple-500' },
      ]
    }
  };

  const currencies = [
    { name: 'USD', symbol: '$', rate: '1.0000', change: '+0.00%', flag: '🇺🇸' },
    { name: 'EUR', symbol: '€', rate: '0.8456', change: '+0.23%', flag: '🇪🇺' },
    { name: 'GBP', symbol: '£', rate: '0.7834', change: '-0.12%', flag: '🇬🇧' },
    { name: 'JPY', symbol: '¥', rate: '149.23', change: '+0.45%', flag: '🇯🇵' },
    { name: 'BTC', symbol: '₿', rate: '43,250', change: '+2.34%', flag: '₿' },
  ];

  return (
    <section id="portfolio" className="section-padding bg-slate-950">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold font-display mb-6">
            Nuestro <span className="text-gradient">Portafolio</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Inversiones reales en mercados globales con datos en tiempo real. 
            Transparencia total en cada operación.
          </p>
        </div>

        {/* Live Market Data */}
        <div className="mb-12">
          <div className="card-glass p-6 mb-8">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-white flex items-center">
                <BarChart3 className="w-6 h-6 mr-2 text-amber-400" />
                Mercados en Vivo
              </h3>
              <div className="flex items-center text-green-400">
                <div className="w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse"></div>
                En tiempo real
              </div>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              {currencies.map((currency, index) => (
                <div key={index} className="bg-white/5 rounded-lg p-4 hover:bg-white/10 transition-colors">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-2xl">{currency.flag}</span>
                    <span className="text-xs text-gray-400">{currency.name}</span>
                  </div>
                  <div className="text-white font-bold">{currency.symbol}{currency.rate}</div>
                  <div className={`text-sm ${currency.change.startsWith('+') ? 'text-green-400' : 'text-red-400'}`}>
                    {currency.change}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Portfolio Tabs */}
        <div className="mb-8">
          <div className="flex flex-wrap justify-center gap-4">
            <button
              onClick={() => setActiveTab('performance')}
              className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                activeTab === 'performance'
                  ? 'bg-amber-500 text-white'
                  : 'bg-white/10 text-gray-300 hover:bg-white/20'
              }`}
            >
              <TrendingUp className="w-5 h-5 inline mr-2" />
              Rendimiento
            </button>
            <button
              onClick={() => setActiveTab('assets')}
              className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                activeTab === 'assets'
                  ? 'bg-amber-500 text-white'
                  : 'bg-white/10 text-gray-300 hover:bg-white/20'
              }`}
            >
              <PieChart className="w-5 h-5 inline mr-2" />
              Activos
            </button>
          </div>
        </div>

        {/* Portfolio Content */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left Column - Data */}
          <div className="card-glass p-8">
            <h3 className="text-2xl font-bold text-white mb-6">
              {portfolioData[activeTab].title}
            </h3>
            
            {activeTab === 'performance' && (
              <div className="space-y-4">
                {portfolioData.performance.data.map((item, index) => (
                  <div key={index} className="flex justify-between items-center p-4 bg-white/5 rounded-lg">
                    <span className="text-gray-300 font-medium">{item.period}</span>
                    <span className={`font-bold text-lg ${item.color}`}>{item.return}</span>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'assets' && (
              <div className="space-y-4">
                {portfolioData.assets.data.map((asset, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-white font-medium">{asset.name}</span>
                      <div className="text-right">
                        <div className="text-white font-bold">{asset.percentage}%</div>
                        <div className="text-gray-400 text-sm">{asset.value}</div>
                      </div>
                    </div>
                    <div className="w-full bg-gray-700 rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full ${asset.color}`}
                        style={{ width: `${asset.percentage}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Right Column - Visual */}
          <div className="card-glass p-8">
            <h3 className="text-2xl font-bold text-white mb-6">
              Gráfico de Rendimiento
            </h3>
            
            {/* Simulación de gráfico de candlestick */}
            <div className="h-64 bg-slate-800 rounded-lg p-4 relative overflow-hidden">
              <div className="absolute inset-0 flex items-end justify-around p-4">
                {[...Array(12)].map((_, i) => {
                  const height = Math.random() * 80 + 20;
                  const isPositive = Math.random() > 0.3;
                  return (
                    <div key={i} className="flex flex-col items-center">
                      <div 
                        className={`w-3 rounded-sm ${isPositive ? 'bg-green-400' : 'bg-red-400'}`}
                        style={{ height: `${height}%` }}
                      ></div>
                    </div>
                  );
                })}
              </div>
              
              {/* Overlay con línea de tendencia */}
              <svg className="absolute inset-0 w-full h-full">
                <path 
                  d="M20,200 Q100,150 180,120 T340,100" 
                  stroke="#fbbf24" 
                  strokeWidth="2" 
                  fill="none"
                  className="animate-pulse-slow"
                />
              </svg>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4 mt-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-green-400">+127.3%</div>
                <div className="text-gray-400 text-sm">Rendimiento Anual</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-white">$2.5M</div>
                <div className="text-gray-400 text-sm">Capital Total</div>
              </div>
            </div>
          </div>
        </div>

        {/* Real Assets Display */}
        <div className="mt-16">
          <h3 className="text-3xl font-bold text-center text-white mb-8">
            Activos <span className="text-gradient">Reales</span>
          </h3>
          
          <div className="grid md:grid-cols-3 gap-8">
            {/* Crypto */}
            <div className="card-glass p-6 text-center">
              <Bitcoin className="w-16 h-16 text-orange-500 mx-auto mb-4" />
              <h4 className="text-xl font-bold text-white mb-2">Criptomonedas</h4>
              <p className="text-gray-300 mb-4">Bitcoin, Ethereum, y altcoins seleccionadas</p>
              <div className="text-2xl font-bold text-orange-500">$625,000</div>
            </div>

            {/* Forex */}
            <div className="card-glass p-6 text-center">
              <DollarSign className="w-16 h-16 text-green-500 mx-auto mb-4" />
              <h4 className="text-xl font-bold text-white mb-2">Divisas</h4>
              <p className="text-gray-300 mb-4">Pares principales: EUR/USD, GBP/USD, USD/JPY</p>
              <div className="text-2xl font-bold text-green-500">$500,000</div>
            </div>

            {/* Stocks */}
            <div className="card-glass p-6 text-center">
              <Banknote className="w-16 h-16 text-blue-500 mx-auto mb-4" />
              <h4 className="text-xl font-bold text-white mb-2">Acciones</h4>
              <p className="text-gray-300 mb-4">Tech giants: AAPL, GOOGL, MSFT, TSLA</p>
              <div className="text-2xl font-bold text-blue-500">$875,000</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
