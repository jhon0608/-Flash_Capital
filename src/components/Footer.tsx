'use client';

import { TrendingUp, Mail, Phone, MapPin, Twitter, Linkedin, Instagram, Youtube } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    company: [
      { name: 'Sobre Nosotros', href: '#team' },
      { name: 'Nuestro Equipo', href: '#team' },
      { name: 'Carreras', href: '#' },
      { name: 'Prensa', href: '#' }
    ],
    services: [
      { name: 'Gestión de Fondos', href: '#portfolio' },
      { name: 'Asesoría Financiera', href: '#contact' },
      { name: 'Trading Algorítmico', href: '#portfolio' },
      { name: 'Academia RunningPips', href: '#academy' }
    ],
    legal: [
      { name: 'Términos de Servicio', href: '#' },
      { name: 'Política de Privacidad', href: '#' },
      { name: 'Divulgación de Riesgos', href: '#' },
      { name: 'Regulaciones', href: '#' }
    ],
    resources: [
      { name: 'Blog', href: '#' },
      { name: 'Webinars', href: '#' },
      { name: 'Reportes de Mercado', href: '#' },
      { name: 'Centro de Ayuda', href: '#' }
    ]
  };

  const socialLinks = [
    { icon: Twitter, href: '#', name: 'Twitter' },
    { icon: Linkedin, href: '#', name: 'LinkedIn' },
    { icon: Instagram, href: '#', name: 'Instagram' },
    { icon: Youtube, href: '#', name: 'YouTube' }
  ];

  return (
    <footer className="bg-slate-950 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="py-16">
          <div className="grid lg:grid-cols-5 gap-8">
            {/* Company Info */}
            <div className="lg:col-span-2">
              <div className="flex items-center space-x-2 mb-6">
                <div className="w-10 h-10 bg-gradient-to-r from-amber-500 to-orange-500 rounded-lg flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-gradient font-display">Flash Capital</h1>
                  <p className="text-xs text-gray-400">Investment Fund</p>
                </div>
              </div>
              
              <p className="text-gray-300 mb-6 leading-relaxed">
                El fondo de inversión más exitoso del mundo, administrado por expertos con más de 15 años 
                de experiencia en mercados financieros globales. Generamos rendimientos excepcionales 
                para nuestros inversores.
              </p>

              {/* Contact Info */}
              <div className="space-y-3">
                <div className="flex items-center text-gray-300">
                  <Mail className="w-5 h-5 mr-3 text-amber-400" />
                  <span>invest@flashcapital.com</span>
                </div>
                <div className="flex items-center text-gray-300">
                  <Phone className="w-5 h-5 mr-3 text-amber-400" />
                  <span>+1 (555) 123-4567</span>
                </div>
                <div className="flex items-center text-gray-300">
                  <MapPin className="w-5 h-5 mr-3 text-amber-400" />
                  <span>Wall Street, New York, NY</span>
                </div>
              </div>
            </div>

            {/* Links Columns */}
            <div>
              <h3 className="text-white font-semibold mb-4">Empresa</h3>
              <ul className="space-y-2">
                {footerLinks.company.map((link, index) => (
                  <li key={index}>
                    <a 
                      href={link.href}
                      className="text-gray-400 hover:text-amber-400 transition-colors"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-white font-semibold mb-4">Servicios</h3>
              <ul className="space-y-2">
                {footerLinks.services.map((link, index) => (
                  <li key={index}>
                    <a 
                      href={link.href}
                      className="text-gray-400 hover:text-amber-400 transition-colors"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-white font-semibold mb-4">Legal</h3>
              <ul className="space-y-2 mb-6">
                {footerLinks.legal.map((link, index) => (
                  <li key={index}>
                    <a 
                      href={link.href}
                      className="text-gray-400 hover:text-amber-400 transition-colors"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>

              <h3 className="text-white font-semibold mb-4">Recursos</h3>
              <ul className="space-y-2">
                {footerLinks.resources.map((link, index) => (
                  <li key={index}>
                    <a 
                      href={link.href}
                      className="text-gray-400 hover:text-amber-400 transition-colors"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Newsletter Signup */}
        <div className="py-8 border-t border-white/10">
          <div className="max-w-md mx-auto text-center">
            <h3 className="text-xl font-bold text-white mb-4">
              Mantente Informado
            </h3>
            <p className="text-gray-400 mb-6">
              Recibe análisis de mercado y oportunidades de inversión directamente en tu email.
            </p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="tu@email.com"
                className="flex-1 px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-amber-400 transition-colors"
              />
              <button className="btn-primary">
                Suscribirse
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="py-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-gray-400 text-sm mb-4 md:mb-0">
              © {currentYear} Flash Capital. Todos los derechos reservados.
            </div>

            {/* Social Links */}
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center text-gray-400 hover:text-amber-400 hover:bg-amber-500/20 transition-all"
                  aria-label={social.name}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Risk Disclaimer */}
        <div className="py-6 border-t border-white/10">
          <div className="text-xs text-gray-500 leading-relaxed">
            <p className="mb-2">
              <strong>Advertencia de Riesgo:</strong> Las inversiones conllevan riesgos y pueden resultar en pérdidas. 
              Los rendimientos pasados no garantizan resultados futuros. Flash Capital está regulado por la SEC.
            </p>
            <p>
              Flash Capital LLC es una empresa de gestión de inversiones registrada. 
              Todos los materiales en este sitio web son solo para fines informativos y no constituyen asesoramiento financiero.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
