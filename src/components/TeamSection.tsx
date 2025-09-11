'use client';

import { Crown, TrendingUp, Code, Linkedin, Twitter, Mail } from 'lucide-react';

export function TeamSection() {
  const team = [
    {
      name: 'Omar Sosa',
      role: 'CEO & Fundador',
      description: 'Visionario líder con más de 15 años de experiencia en mercados financieros globales. Especialista en estrategias de inversión de alto rendimiento.',
      image: '/team/omar-sosa.jpg', // Placeholder - reemplazar con imagen real
      icon: Crown,
      achievements: ['15+ años experiencia', 'Ex-Goldman Sachs', '$500M+ gestionados'],
      social: {
        linkedin: '#',
        twitter: '#',
        email: 'omar@flashcapital.com'
      }
    },
    {
      name: 'Carlos Cueva',
      role: 'Administrador de Fondos',
      description: 'Experto en análisis cuantitativo y gestión de riesgos. Maestro en crear portafolios diversificados con rendimientos consistentes.',
      image: '/team/carlos-cueva.jpg', // Placeholder - reemplazar con imagen real
      icon: TrendingUp,
      achievements: ['CFA Charterholder', 'MIT Finance', '127% ROI promedio'],
      social: {
        linkedin: '#',
        twitter: '#',
        email: 'carlos@flashcapital.com'
      }
    },
    {
      name: 'Omar Sosa Jr.',
      role: 'CTO & Administrador de Tecnología',
      description: 'Innovador tecnológico especializado en fintech y trading algorítmico. Arquitecto de nuestras plataformas de inversión automatizada.',
      image: '/team/omar-jr.jpg', // Placeholder - reemplazar con imagen real
      icon: Code,
      achievements: ['Stanford CS', 'Ex-Tesla', 'AI Trading Systems'],
      social: {
        linkedin: '#',
        twitter: '#',
        email: 'omar.jr@flashcapital.com'
      }
    }
  ];

  return (
    <section id="team" className="section-padding bg-slate-900/50">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold font-display mb-6">
            Nuestro <span className="text-gradient">Equipo Elite</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Tres mentes brillantes unidas por una visión: crear el fondo de inversiones 
            más exitoso y tecnológicamente avanzado del mundo.
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {team.map((member, index) => (
            <div key={index} className="group">
              <div className="card-glass p-8 h-full hover:bg-white/10 transition-all duration-300 transform hover:-translate-y-2">
                {/* Avatar y rol */}
                <div className="text-center mb-6">
                  <div className="relative inline-block mb-4">
                    <div className="w-24 h-24 bg-gradient-to-br from-amber-500 to-orange-500 rounded-full flex items-center justify-center mb-4 mx-auto">
                      <member.icon className="w-12 h-12 text-white" />
                    </div>
                    <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-green-500 rounded-full border-4 border-slate-900 flex items-center justify-center">
                      <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                    </div>
                  </div>
                  
                  <h3 className="text-2xl font-bold text-white mb-2 font-display">
                    {member.name}
                  </h3>
                  <p className="text-amber-400 font-semibold mb-4">
                    {member.role}
                  </p>
                </div>

                {/* Descripción */}
                <p className="text-gray-300 mb-6 leading-relaxed">
                  {member.description}
                </p>

                {/* Logros */}
                <div className="mb-6">
                  <h4 className="text-white font-semibold mb-3">Logros Destacados:</h4>
                  <ul className="space-y-2">
                    {member.achievements.map((achievement, i) => (
                      <li key={i} className="flex items-center text-gray-300 text-sm">
                        <div className="w-2 h-2 bg-amber-400 rounded-full mr-3"></div>
                        {achievement}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Social Links */}
                <div className="flex justify-center space-x-4 pt-4 border-t border-white/10">
                  <a 
                    href={member.social.linkedin}
                    className="p-2 bg-white/5 rounded-lg hover:bg-amber-500/20 transition-colors group"
                  >
                    <Linkedin className="w-5 h-5 text-gray-400 group-hover:text-amber-400" />
                  </a>
                  <a 
                    href={member.social.twitter}
                    className="p-2 bg-white/5 rounded-lg hover:bg-amber-500/20 transition-colors group"
                  >
                    <Twitter className="w-5 h-5 text-gray-400 group-hover:text-amber-400" />
                  </a>
                  <a 
                    href={`mailto:${member.social.email}`}
                    className="p-2 bg-white/5 rounded-lg hover:bg-amber-500/20 transition-colors group"
                  >
                    <Mail className="w-5 h-5 text-gray-400 group-hover:text-amber-400" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <div className="card-glass p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-white mb-4">
              ¿Listo para invertir con los mejores?
            </h3>
            <p className="text-gray-300 mb-6">
              Únete a más de 500 inversores que confían en nuestro equipo para hacer crecer su patrimonio.
            </p>
            <button className="btn-primary">
              Conoce Nuestro Track Record
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
