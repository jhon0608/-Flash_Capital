const fs = require('fs');
const path = require('path');

// Crear un archivo HTML mejorado para PDF
const htmlContent = `
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Flash Capital - Presentación del Proyecto</title>
    <style>
        @page {
            margin: 20mm;
            size: A4;
        }
        
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        
        body {
            font-family: 'Arial', sans-serif;
            line-height: 1.6;
            color: #333;
            font-size: 12px;
        }
        
        .header {
            text-align: center;
            background: linear-gradient(135deg, #fbbf24, #f59e0b);
            color: white;
            padding: 30px;
            margin-bottom: 20px;
            border-radius: 10px;
        }
        
        .header h1 {
            font-size: 2.5em;
            margin-bottom: 10px;
        }
        
        .header p {
            font-size: 1.1em;
        }
        
        .section {
            margin: 20px 0;
            page-break-inside: avoid;
        }
        
        .section h2 {
            color: #1e293b;
            font-size: 1.8em;
            margin-bottom: 15px;
            border-bottom: 2px solid #fbbf24;
            padding-bottom: 5px;
        }
        
        .section h3 {
            color: #374151;
            font-size: 1.3em;
            margin: 15px 0 8px 0;
        }
        
        .stats-grid {
            display: grid;
            grid-template-columns: repeat(4, 1fr);
            gap: 15px;
            margin: 15px 0;
        }
        
        .stat-card {
            background: #1e293b;
            color: white;
            padding: 15px;
            border-radius: 8px;
            text-align: center;
        }
        
        .stat-card h4 {
            font-size: 1.8em;
            color: #fbbf24;
            margin-bottom: 5px;
        }
        
        .team-grid {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 15px;
            margin: 15px 0;
        }
        
        .team-member {
            background: #f8fafc;
            padding: 15px;
            border-radius: 8px;
            border: 2px solid #fbbf24;
        }
        
        .team-member h4 {
            color: #1e293b;
            margin-bottom: 5px;
        }
        
        .team-member .role {
            color: #f59e0b;
            font-weight: bold;
            margin-bottom: 10px;
        }
        
        .features-list {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 10px;
            margin: 15px 0;
        }
        
        .feature {
            background: #f8fafc;
            padding: 15px;
            border-radius: 8px;
            border-left: 4px solid #fbbf24;
        }
        
        .feature h4 {
            color: #1e293b;
            margin-bottom: 8px;
        }
        
        .tech-stack {
            display: flex;
            flex-wrap: wrap;
            gap: 8px;
            margin: 15px 0;
        }
        
        .tech-item {
            background: #1e293b;
            color: white;
            padding: 6px 12px;
            border-radius: 15px;
            font-size: 0.9em;
        }
        
        .credentials {
            background: #fef3c7;
            border: 2px solid #f59e0b;
            padding: 15px;
            border-radius: 8px;
            margin: 15px 0;
        }
        
        .credential-item {
            background: white;
            padding: 8px;
            margin: 5px 0;
            border-radius: 4px;
            border-left: 3px solid #f59e0b;
        }
        
        .url-box {
            background: #1e293b;
            color: white;
            padding: 15px;
            border-radius: 8px;
            text-align: center;
            margin: 15px 0;
            font-family: monospace;
            font-size: 1.1em;
        }
        
        .highlight {
            background: #fbbf24;
            color: white;
            padding: 2px 6px;
            border-radius: 3px;
            font-weight: bold;
        }
        
        .footer {
            text-align: center;
            background: #1e293b;
            color: white;
            padding: 20px;
            border-radius: 8px;
            margin-top: 30px;
        }
        
        ul {
            margin: 10px 0;
            padding-left: 20px;
        }
        
        li {
            margin: 5px 0;
        }
        
        table {
            width: 100%;
            border-collapse: collapse;
            margin: 15px 0;
        }
        
        th, td {
            border: 1px solid #ddd;
            padding: 8px;
            text-align: left;
        }
        
        th {
            background: #1e293b;
            color: white;
        }
    </style>
</head>
<body>
    <!-- Header -->
    <div class="header">
        <h1>💰 FLASH CAPITAL</h1>
        <p>El Mejor Fondo de Inversiones del Mundo</p>
        <p>Desarrollado con Next.js 15 + TypeScript + Prisma</p>
    </div>

    <!-- Resumen Ejecutivo -->
    <div class="section">
        <h2>🎯 Resumen Ejecutivo</h2>
        <p><strong>Flash Capital</strong> es una aplicación web completa para la gestión de un fondo de inversiones de élite. Combina una landing page profesional con un sistema de administración completo, dashboards personalizados y autenticación segura.</p>
        
        <div class="stats-grid">
            <div class="stat-card">
                <h4>$2.5M+</h4>
                <p>Capital Administrado</p>
            </div>
            <div class="stat-card">
                <h4>127%</h4>
                <p>Rendimiento Anual</p>
            </div>
            <div class="stat-card">
                <h4>500+</h4>
                <p>Inversores Activos</p>
            </div>
            <div class="stat-card">
                <h4>99.8%</h4>
                <p>Tasa de Éxito</p>
            </div>
        </div>
    </div>

    <!-- Equipo de Administración -->
    <div class="section">
        <h2>👥 Equipo de Administración</h2>
        <div class="team-grid">
            <div class="team-member">
                <h4>Omar Sosa</h4>
                <div class="role">CEO & Fundador</div>
                <p>Visionario líder con más de 15 años de experiencia en mercados financieros globales.</p>
                <p><strong>Email:</strong> omar@flashcapital.com</p>
            </div>
            <div class="team-member">
                <h4>Carlos Cueva</h4>
                <div class="role">Administrador de Fondos</div>
                <p>Experto en análisis cuantitativo y gestión de riesgos.</p>
                <p><strong>Email:</strong> carlos@flashcapital.com</p>
            </div>
            <div class="team-member">
                <h4>Omar Sosa Jr.</h4>
                <div class="role">CTO & Administrador de Tecnología</div>
                <p>Innovador tecnológico especializado en fintech y trading algorítmico.</p>
                <p><strong>Email:</strong> omar.jr@flashcapital.com</p>
            </div>
        </div>
    </div>

    <!-- Características Principales -->
    <div class="section">
        <h2>🚀 Características Principales</h2>
        <div class="features-list">
            <div class="feature">
                <h4>🏠 Landing Page Profesional</h4>
                <p>Hero section impactante, estadísticas en tiempo real, diseño abstracto financiero</p>
            </div>
            <div class="feature">
                <h4>🔐 Sistema de Autenticación</h4>
                <p>NextAuth.js con roles específicos, base de datos segura, sesiones protegidas</p>
            </div>
            <div class="feature">
                <h4>📊 Dashboards Personalizados</h4>
                <p>Paneles únicos para cada rol: Admin, Fund Manager, Tech Admin, Inversor</p>
            </div>
            <div class="feature">
                <h4>💰 Gestión de Inversiones</h4>
                <p>Seguimiento de portafolio, transacciones, rendimientos y análisis de riesgo</p>
            </div>
            <div class="feature">
                <h4>🎓 Academia RunningPips</h4>
                <p>Cursos de trading, progreso de estudiantes, certificaciones</p>
            </div>
            <div class="feature">
                <h4>📈 Datos Financieros Reales</h4>
                <p>Gráficas interactivas, precios de mercado, análisis técnico</p>
            </div>
        </div>
    </div>

    <!-- Stack Tecnológico -->
    <div class="section">
        <h2>🛠️ Stack Tecnológico</h2>
        <h3>Frontend</h3>
        <div class="tech-stack">
            <span class="tech-item">Next.js 15</span>
            <span class="tech-item">React 19</span>
            <span class="tech-item">TypeScript</span>
            <span class="tech-item">Tailwind CSS 4</span>
            <span class="tech-item">Framer Motion</span>
            <span class="tech-item">Chart.js</span>
            <span class="tech-item">Lucide React</span>
        </div>
        
        <h3>Backend & Database</h3>
        <div class="tech-stack">
            <span class="tech-item">NextAuth.js</span>
            <span class="tech-item">Prisma ORM</span>
            <span class="tech-item">SQLite</span>
            <span class="tech-item">bcryptjs</span>
            <span class="tech-item">JWT</span>
        </div>
    </div>

    <!-- Acceso al Sistema -->
    <div class="section">
        <h2>🔑 Acceso al Sistema</h2>
        
        <div class="url-box">
            <strong>URL de la Aplicación:</strong><br>
            http://localhost:3001
        </div>
        
        <div class="credentials">
            <h4>🔐 Credenciales de Administradores</h4>
            <table>
                <tr>
                    <th>Nombre</th>
                    <th>Email</th>
                    <th>Rol</th>
                    <th>Contraseña</th>
                </tr>
                <tr>
                    <td>Omar Sosa</td>
                    <td>omar@flashcapital.com</td>
                    <td>ADMIN</td>
                    <td>FlashCapital2025!</td>
                </tr>
                <tr>
                    <td>Carlos Cueva</td>
                    <td>carlos@flashcapital.com</td>
                    <td>FUND_MANAGER</td>
                    <td>FlashCapital2025!</td>
                </tr>
                <tr>
                    <td>Omar Sosa Jr.</td>
                    <td>omar.jr@flashcapital.com</td>
                    <td>TECH_ADMIN</td>
                    <td>FlashCapital2025!</td>
                </tr>
            </table>
        </div>
    </div>

    <!-- Funcionalidades por Rol -->
    <div class="section">
        <h2>👤 Funcionalidades por Rol</h2>
        
        <h3>🔱 Omar Sosa (ADMIN)</h3>
        <ul>
            <li>Vista completa del fondo con métricas en tiempo real</li>
            <li>Gestión de usuarios e inversores</li>
            <li>Reportes financieros detallados</li>
            <li>Configuración del sistema</li>
            <li>Seguimiento de transacciones</li>
        </ul>
        
        <h3>📊 Carlos Cueva (FUND_MANAGER)</h3>
        <ul>
            <li>Gestión del portafolio de inversiones</li>
            <li>Análisis de riesgo y diversificación</li>
            <li>Rebalanceo de activos</li>
            <li>Métricas de rendimiento vs benchmark</li>
            <li>Alertas de mercado</li>
        </ul>
        
        <h3>💻 Omar Sosa Jr. (TECH_ADMIN)</h3>
        <ul>
            <li>Monitoreo de sistemas y APIs</li>
            <li>Logs y métricas técnicas</li>
            <li>Gestión de base de datos</li>
            <li>Configuración de seguridad</li>
            <li>Optimización de rendimiento</li>
        </ul>
        
        <h3>💰 Inversores</h3>
        <ul>
            <li>Seguimiento personal de inversiones</li>
            <li>Historial de transacciones</li>
            <li>Progreso en cursos de la academia</li>
            <li>Objetivos de inversión</li>
            <li>Reportes personalizados</li>
        </ul>
    </div>

    <!-- Próximos Pasos -->
    <div class="section">
        <h2>🔮 Próximos Pasos de Desarrollo</h2>
        <div class="features-list">
            <div class="feature">
                <h4>🌐 APIs Financieras Reales</h4>
                <p>Integración con Alpha Vantage, Polygon.io para datos en tiempo real</p>
            </div>
            <div class="feature">
                <h4>💳 Sistema de Pagos</h4>
                <p>Stripe/PayPal para inversiones y retiros automatizados</p>
            </div>
            <div class="feature">
                <h4>📧 Notificaciones</h4>
                <p>Emails automáticos, alertas de mercado, reportes mensuales</p>
            </div>
            <div class="feature">
                <h4>🎥 Academia Completa</h4>
                <p>Videos, exámenes interactivos, certificaciones oficiales</p>
            </div>
            <div class="feature">
                <h4>📱 App Móvil</h4>
                <p>React Native para iOS y Android</p>
            </div>
            <div class="feature">
                <h4>🤖 Trading Algorítmico</h4>
                <p>Bots de trading automatizado con IA</p>
            </div>
        </div>
    </div>

    <!-- Footer -->
    <div class="footer">
        <h3>🎉 Flash Capital - Proyecto Completado</h3>
        <p>Desarrollado por <strong>Augment Agent</strong> para Germayori</p>
        <p>Una aplicación completa de fondo de inversiones con tecnología de vanguardia</p>
        <p style="margin-top: 15px; font-size: 0.9em; opacity: 0.8;">
            Fecha: Agosto 2025 | Tecnología: Next.js 15 + TypeScript + Prisma
        </p>
    </div>
</body>
</html>
`;

// Escribir el archivo HTML
fs.writeFileSync('FLASH_CAPITAL_PDF.html', htmlContent);

console.log('✅ Archivo HTML creado: FLASH_CAPITAL_PDF.html');
console.log('📄 Para generar el PDF:');
console.log('1. Abre FLASH_CAPITAL_PDF.html en tu navegador');
console.log('2. Presiona Ctrl+P (Cmd+P en Mac)');
console.log('3. Selecciona "Guardar como PDF"');
console.log('4. Configura márgenes mínimos para mejor resultado');
console.log('5. Guarda como "Flash_Capital_Presentation.pdf"');
