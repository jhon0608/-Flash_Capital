'use client';

import { useState } from 'react';
import { Mail, Phone, MapPin, Send, User, Lock, Eye, EyeOff, DollarSign } from 'lucide-react';

export function ContactSection() {
  const [activeForm, setActiveForm] = useState('contact');
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    investment: '',
    message: '',
    password: '',
    confirmPassword: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Aquí iría la lógica de envío del formulario
    console.log('Form submitted:', formData);
  };

  const investmentOptions = [
    { value: '10000-50000', label: '$10,000 - $50,000' },
    { value: '50000-100000', label: '$50,000 - $100,000' },
    { value: '100000-500000', label: '$100,000 - $500,000' },
    { value: '500000+', label: '$500,000+' }
  ];

  return (
    <section id="contact" className="section-padding bg-slate-950">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold font-display mb-6">
            Comienza tu <span className="text-gradient">Inversión</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Únete a Flash Capital y comienza a generar rendimientos excepcionales. 
            Nuestro equipo está listo para ayudarte a alcanzar tus metas financieras.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left Column - Contact Info */}
          <div>
            <div className="card-glass p-8 mb-8">
              <h3 className="text-2xl font-bold text-white mb-6">Información de Contacto</h3>
              
              <div className="space-y-6">
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-amber-500/20 rounded-full flex items-center justify-center mr-4">
                    <Mail className="w-6 h-6 text-amber-400" />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold">Email</h4>
                    <p className="text-gray-300">invest@flashcapital.com</p>
                  </div>
                </div>

                <div className="flex items-center">
                  <div className="w-12 h-12 bg-amber-500/20 rounded-full flex items-center justify-center mr-4">
                    <Phone className="w-6 h-6 text-amber-400" />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold">Teléfono</h4>
                    <p className="text-gray-300">+1 (555) 123-4567</p>
                  </div>
                </div>

                <div className="flex items-center">
                  <div className="w-12 h-12 bg-amber-500/20 rounded-full flex items-center justify-center mr-4">
                    <MapPin className="w-6 h-6 text-amber-400" />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold">Oficina</h4>
                    <p className="text-gray-300">Wall Street, New York, NY</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Investment Stats */}
            <div className="card-glass p-8">
              <h3 className="text-2xl font-bold text-white mb-6">¿Por qué Flash Capital?</h3>
              
              <div className="space-y-4">
                <div className="flex justify-between items-center p-4 bg-white/5 rounded-lg">
                  <span className="text-gray-300">Inversión mínima</span>
                  <span className="text-amber-400 font-bold">$10,000</span>
                </div>
                <div className="flex justify-between items-center p-4 bg-white/5 rounded-lg">
                  <span className="text-gray-300">Rendimiento promedio</span>
                  <span className="text-green-400 font-bold">127% anual</span>
                </div>
                <div className="flex justify-between items-center p-4 bg-white/5 rounded-lg">
                  <span className="text-gray-300">Tiempo de procesamiento</span>
                  <span className="text-blue-400 font-bold">24-48 horas</span>
                </div>
                <div className="flex justify-between items-center p-4 bg-white/5 rounded-lg">
                  <span className="text-gray-300">Comisión de gestión</span>
                  <span className="text-purple-400 font-bold">2% anual</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Forms */}
          <div>
            {/* Form Tabs */}
            <div className="flex mb-8">
              <button
                onClick={() => setActiveForm('contact')}
                className={`flex-1 py-3 px-6 rounded-l-lg font-semibold transition-all ${
                  activeForm === 'contact'
                    ? 'bg-amber-500 text-white'
                    : 'bg-white/10 text-gray-300 hover:bg-white/20'
                }`}
              >
                Contacto
              </button>
              <button
                onClick={() => setActiveForm('register')}
                className={`flex-1 py-3 px-6 font-semibold transition-all ${
                  activeForm === 'register'
                    ? 'bg-amber-500 text-white'
                    : 'bg-white/10 text-gray-300 hover:bg-white/20'
                }`}
              >
                Registro
              </button>
              <a
                href="/auth/signin"
                className="flex-1 py-3 px-6 rounded-r-lg font-semibold transition-all bg-white/10 text-gray-300 hover:bg-white/20 text-center"
              >
                Iniciar Sesión
              </a>
            </div>

            <div className="card-glass p-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Contact Form */}
                {activeForm === 'contact' && (
                  <>
                    <div>
                      <label className="block text-white font-semibold mb-2">Nombre Completo</label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-amber-400 transition-colors"
                        placeholder="Tu nombre completo"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-white font-semibold mb-2">Email</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-amber-400 transition-colors"
                        placeholder="tu@email.com"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-white font-semibold mb-2">Teléfono</label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-amber-400 transition-colors"
                        placeholder="+1 (555) 123-4567"
                      />
                    </div>

                    <div>
                      <label className="block text-white font-semibold mb-2">Monto de Inversión</label>
                      <select
                        name="investment"
                        value={formData.investment}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-amber-400 transition-colors"
                        required
                      >
                        <option value="">Selecciona un rango</option>
                        {investmentOptions.map((option) => (
                          <option key={option.value} value={option.value} className="bg-slate-800">
                            {option.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-white font-semibold mb-2">Mensaje</label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        rows={4}
                        className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-amber-400 transition-colors resize-none"
                        placeholder="Cuéntanos sobre tus objetivos de inversión..."
                      ></textarea>
                    </div>
                  </>
                )}

                {/* Register Form */}
                {activeForm === 'register' && (
                  <>
                    <div>
                      <label className="block text-white font-semibold mb-2">Nombre Completo</label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-amber-400 transition-colors"
                        placeholder="Tu nombre completo"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-white font-semibold mb-2">Email</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-amber-400 transition-colors"
                        placeholder="tu@email.com"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-white font-semibold mb-2">Contraseña</label>
                      <div className="relative">
                        <input
                          type={showPassword ? 'text' : 'password'}
                          name="password"
                          value={formData.password}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-amber-400 transition-colors pr-12"
                          placeholder="Contraseña segura"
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

                    <div>
                      <label className="block text-white font-semibold mb-2">Confirmar Contraseña</label>
                      <input
                        type="password"
                        name="confirmPassword"
                        value={formData.confirmPassword}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-amber-400 transition-colors"
                        placeholder="Confirma tu contraseña"
                        required
                      />
                    </div>
                  </>
                )}

                {/* Login Form */}
                {activeForm === 'login' && (
                  <>
                    <div>
                      <label className="block text-white font-semibold mb-2">Email</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-amber-400 transition-colors"
                        placeholder="tu@email.com"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-white font-semibold mb-2">Contraseña</label>
                      <div className="relative">
                        <input
                          type={showPassword ? 'text' : 'password'}
                          name="password"
                          value={formData.password}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-amber-400 transition-colors pr-12"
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

                    <div className="text-right">
                      <a href="#" className="text-amber-400 hover:text-amber-300 text-sm">
                        ¿Olvidaste tu contraseña?
                      </a>
                    </div>
                  </>
                )}

                <button type="submit" className="w-full btn-primary group">
                  {activeForm === 'contact' && (
                    <>
                      Enviar Mensaje
                      <Send className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                    </>
                  )}
                  {activeForm === 'register' && (
                    <>
                      Crear Cuenta
                      <User className="w-5 h-5 ml-2" />
                    </>
                  )}
                  {activeForm === 'login' && (
                    <>
                      Iniciar Sesión
                      <Lock className="w-5 h-5 ml-2" />
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
