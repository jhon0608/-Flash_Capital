import { prisma } from './prisma'
import bcrypt from 'bcryptjs'
import { UserRole } from '@prisma/client'

export async function seedAdministrators() {
  try {
    // Administradores de Flash Capital
    const administrators = [
      {
        name: 'Omar Sosa',
        email: 'omar@flashcapital.com',
        password: 'FlashCapital2025!',
        role: UserRole.ADMIN,
        phone: '+1 (555) 123-4567',
        avatar: '/team/omar-sosa.jpg'
      },
      {
        name: 'Carlos Cueva',
        email: 'carlos@flashcapital.com',
        password: 'FlashCapital2025!',
        role: UserRole.FUND_MANAGER,
        phone: '+1 (555) 123-4568',
        avatar: '/team/carlos-cueva.jpg'
      },
      {
        name: 'Omar Sosa Jr.',
        email: 'omar.jr@flashcapital.com',
        password: 'FlashCapital2025!',
        role: UserRole.TECH_ADMIN,
        phone: '+1 (555) 123-4569',
        avatar: '/team/omar-jr.jpg'
      }
    ]

    for (const admin of administrators) {
      // Verificar si ya existe
      const existingUser = await prisma.user.findUnique({
        where: { email: admin.email }
      })

      if (!existingUser) {
        // Hash de la contraseña
        const hashedPassword = await bcrypt.hash(admin.password, 12)

        await prisma.user.create({
          data: {
            ...admin,
            password: hashedPassword
          }
        })

        console.log(`✅ Administrador creado: ${admin.name} (${admin.email})`)
      } else {
        console.log(`⚠️  Administrador ya existe: ${admin.name} (${admin.email})`)
      }
    }

    // Crear datos de ejemplo del fondo
    await seedFundData()
    
    console.log('🎉 Seed completado exitosamente!')
  } catch (error) {
    console.error('❌ Error en seed:', error)
    throw error
  }
}

async function seedFundData() {
  // Datos de rendimiento del fondo
  const performanceData = [
    { date: new Date('2024-01-01'), totalValue: 1000000, returns: 0, returnPercent: 0, investors: 50 },
    { date: new Date('2024-02-01'), totalValue: 1120000, returns: 120000, returnPercent: 12, investors: 65 },
    { date: new Date('2024-03-01'), totalValue: 1350000, returns: 350000, returnPercent: 35, investors: 85 },
    { date: new Date('2024-04-01'), totalValue: 1580000, returns: 580000, returnPercent: 58, investors: 120 },
    { date: new Date('2024-05-01'), totalValue: 1890000, returns: 890000, returnPercent: 89, investors: 180 },
    { date: new Date('2024-06-01'), totalValue: 2150000, returns: 1150000, returnPercent: 115, investors: 250 },
    { date: new Date('2024-07-01'), totalValue: 2380000, returns: 1380000, returnPercent: 138, investors: 320 },
    { date: new Date('2024-08-01'), totalValue: 2500000, returns: 1500000, returnPercent: 150, investors: 400 },
  ]

  for (const data of performanceData) {
    const existing = await prisma.fundPerformance.findFirst({
      where: { date: data.date }
    })

    if (!existing) {
      await prisma.fundPerformance.create({ data })
    }
  }

  // Datos de mercado
  const marketData = [
    { symbol: 'BTC', name: 'Bitcoin', price: 43250, change: 1250, changePercent: 2.98, volume: 28500000000, marketCap: 850000000000 },
    { symbol: 'ETH', name: 'Ethereum', price: 2650, change: 85, changePercent: 3.32, volume: 15200000000, marketCap: 320000000000 },
    { symbol: 'AAPL', name: 'Apple Inc.', price: 185.50, change: 2.30, changePercent: 1.26, volume: 45000000, marketCap: 2900000000000 },
    { symbol: 'GOOGL', name: 'Alphabet Inc.', price: 142.80, change: -1.20, changePercent: -0.83, volume: 28000000, marketCap: 1800000000000 },
    { symbol: 'TSLA', name: 'Tesla Inc.', price: 248.90, change: 8.50, changePercent: 3.54, volume: 95000000, marketCap: 790000000000 },
  ]

  for (const data of marketData) {
    await prisma.marketData.upsert({
      where: { symbol: data.symbol },
      update: data,
      create: data
    })
  }

  // Cursos de la academia
  const courses = [
    {
      title: 'Fundamentos del Trading',
      description: 'Aprende los conceptos básicos del trading y análisis técnico desde cero.',
      price: 299,
      duration: '4 semanas',
      level: 'BEGINNER' as const,
      image: '/courses/fundamentals.jpg'
    },
    {
      title: 'Trading Avanzado',
      description: 'Estrategias profesionales y algoritmos de trading para traders experimentados.',
      price: 599,
      duration: '8 semanas',
      level: 'ADVANCED' as const,
      image: '/courses/advanced.jpg'
    },
    {
      title: 'Inversión en Criptomonedas',
      description: 'Domina el mercado crypto con estrategias probadas y análisis técnico.',
      price: 399,
      duration: '6 semanas',
      level: 'INTERMEDIATE' as const,
      image: '/courses/crypto.jpg'
    }
  ]

  for (const courseData of courses) {
    const existing = await prisma.course.findFirst({
      where: { title: courseData.title }
    })

    if (!existing) {
      await prisma.course.create({ data: courseData })
    }
  }
}

// Ejecutar seed si se llama directamente
if (require.main === module) {
  seedAdministrators()
    .then(() => {
      console.log('✅ Seed ejecutado exitosamente')
      process.exit(0)
    })
    .catch((error) => {
      console.error('❌ Error ejecutando seed:', error)
      process.exit(1)
    })
}
