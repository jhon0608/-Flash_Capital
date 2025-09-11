'use client';

import { BookOpen, Award, Users, TrendingUp, Star, Play, CheckCircle } from 'lucide-react';

export function AcademySection() {
  const courses = [
    {
      title: 'Fundamentos del Trading',
      description: 'Aprende los conceptos básicos del trading y análisis técnico',
      duration: '4 semanas',
      students: '1,250+',
      rating: 4.9,
      price: '$299',
      image: '/courses/fundamentals.jpg',
      features: ['Análisis técnico', 'Gestión de riesgo', 'Psicología del trading']
    },
    {
      title: 'Trading Avanzado',
      description: 'Estrategias profesionales y algoritmos de trading',
      duration: '8 semanas',
      students: '850+',
      rating: 4.8,
      price: '$599',
      image: '/courses/advanced.jpg',
      features: ['Algoritmos', 'Backtesting', 'Trading automatizado']
    },
    {
      title: 'Inversión en Criptomonedas',
      description: 'Domina el mercado crypto con estrategias probadas',
      duration: '6 semanas',
      students: '2,100+',
      rating: 4.9,
      price: '$399',
      image: '/courses/crypto.jpg',
      features: ['DeFi', 'NFTs', 'Análisis on-chain']
    }
  ];

  const achievements = [
    { icon: Users, value: '5,000+', label: 'Estudiantes Graduados' },
    { icon: Award, value: '95%', label: 'Tasa de Éxito' },
    { icon: TrendingUp, value: '$2.1M', label: 'Ganancias Generadas' },
    { icon: Star, value: '4.9/5', label: 'Rating Promedio' }
  ];

  const testimonials = [
    {
      name: 'María González',
      role: 'Trader Independiente',
      content: 'RunningPips cambió mi vida. En 6 meses pasé de principiante a generar $5,000 mensuales.',
      rating: 5,
      profit: '+$45,000'
    },
    {
      name: 'Carlos Mendoza',
      role: 'Inversionista',
      content: 'La mejor academia de trading en español. Metodología clara y resultados reales.',
      rating: 5,
      profit: '+$28,000'
    },
    {
      name: 'Ana Rodríguez',
      role: 'Crypto Trader',
      content: 'Aprendí a invertir en crypto de forma segura y rentable. Excelente contenido.',
      rating: 5,
      profit: '+$67,000'
    }
  ];

  return (
    <section id="academy" className="section-padding bg-slate-900/30">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-medium mb-6">
            <BookOpen className="w-4 h-4 mr-2" />
            Academia RunningPips
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold font-display mb-6">
            Aprende de los <span className="text-gradient">Mejores</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            La academia de trading más exitosa de Latinoamérica. Más de 5,000 estudiantes 
            han transformado sus vidas financieras con nuestros cursos.
          </p>
        </div>

        {/* Achievements */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {achievements.map((achievement, index) => (
            <div key={index} className="card-glass p-6 text-center">
              <div className="w-12 h-12 bg-blue-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <achievement.icon className="w-6 h-6 text-blue-400" />
              </div>
              <div className="text-2xl font-bold text-white mb-1">
                {achievement.value}
              </div>
              <div className="text-gray-400 text-sm">
                {achievement.label}
              </div>
            </div>
          ))}
        </div>

        {/* Courses */}
        <div className="mb-16">
          <h3 className="text-3xl font-bold text-center text-white mb-12">
            Nuestros <span className="text-gradient">Cursos</span>
          </h3>
          
          <div className="grid md:grid-cols-3 gap-8">
            {courses.map((course, index) => (
              <div key={index} className="card-glass overflow-hidden group hover:bg-white/10 transition-all duration-300">
                {/* Course Image Placeholder */}
                <div className="h-48 bg-gradient-to-br from-blue-600 to-purple-600 relative overflow-hidden">
                  <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                    <Play className="w-16 h-16 text-white opacity-80 group-hover:scale-110 transition-transform" />
                  </div>
                  <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-sm rounded-full px-3 py-1 text-white text-sm font-semibold">
                    {course.price}
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center text-yellow-400">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className={`w-4 h-4 ${i < Math.floor(course.rating) ? 'fill-current' : ''}`} />
                      ))}
                      <span className="ml-2 text-white text-sm">{course.rating}</span>
                    </div>
                    <span className="text-gray-400 text-sm">{course.students} estudiantes</span>
                  </div>

                  <h4 className="text-xl font-bold text-white mb-3">{course.title}</h4>
                  <p className="text-gray-300 mb-4">{course.description}</p>
                  
                  <div className="flex items-center text-gray-400 text-sm mb-4">
                    <BookOpen className="w-4 h-4 mr-2" />
                    {course.duration}
                  </div>

                  <div className="space-y-2 mb-6">
                    {course.features.map((feature, i) => (
                      <div key={i} className="flex items-center text-gray-300 text-sm">
                        <CheckCircle className="w-4 h-4 text-green-400 mr-2" />
                        {feature}
                      </div>
                    ))}
                  </div>

                  <button className="w-full btn-primary">
                    Inscribirse Ahora
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Testimonials */}
        <div className="mb-16">
          <h3 className="text-3xl font-bold text-center text-white mb-12">
            Historias de <span className="text-gradient">Éxito</span>
          </h3>
          
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="card-glass p-6">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center mr-4">
                    <span className="text-white font-bold text-lg">
                      {testimonial.name.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <h4 className="text-white font-semibold">{testimonial.name}</h4>
                    <p className="text-gray-400 text-sm">{testimonial.role}</p>
                  </div>
                </div>

                <div className="flex items-center mb-3">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                  ))}
                </div>

                <p className="text-gray-300 mb-4 italic">"{testimonial.content}"</p>
                
                <div className="text-right">
                  <span className="text-green-400 font-bold text-lg">
                    {testimonial.profit}
                  </span>
                  <span className="text-gray-400 text-sm ml-2">en ganancias</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <div className="card-glass p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-white mb-4">
              ¿Listo para transformar tu futuro financiero?
            </h3>
            <p className="text-gray-300 mb-6">
              Únete a miles de estudiantes que ya están generando ingresos consistentes con el trading.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="btn-primary">
                Ver Todos los Cursos
              </button>
              <button className="btn-secondary">
                Clase Gratuita
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
