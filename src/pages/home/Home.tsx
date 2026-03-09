import { useNavigate } from 'react-router-dom'
import './Home.css'
import type { JSX } from 'react'

interface Module {
  id: string
  title: string
  description: string
  stat: string
  statLabel: string
  icon: JSX.Element
  accent: string
  path: string
}

const modules: Module[] = [
  {
    id: 'productos',
    title: 'Productos',
    description: 'Gestiona tu catálogo de productos, precios e inventario.',
    stat: '248',
    statLabel: 'productos activos',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5M10 11.25h4M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z" />
      </svg>
    ),
    accent: '#22D3EE',
    path: '/productos',
  },
  {
    id: 'facturas',
    title: 'Facturas',
    description: 'Consulta, emite y administra todas tus facturas y pagos.',
    stat: '$128k',
    statLabel: 'en el mes',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
      </svg>
    ),
    accent: '#3B82F6',
    path: '/facturas',
  },
  {
    id: 'usuarios',
    title: 'Usuarios',
    description: 'Administra cuentas, roles y permisos de tu equipo.',
    stat: '34',
    statLabel: 'usuarios activos',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" />
      </svg>
    ),
    accent: '#0EA5E9',
    path: '/usuarios',
  },
]

export default function Home() {
  const navigate = useNavigate()

  return (
    <div className="home">
      <div className="home__bg" />

      <header className="home__header">
        <div className="home__logo">
          <span className="home__logo-mark">◈</span>
          <span className="home__logo-text">AdminPanel</span>
        </div>
        <div className="home__header-meta">Panel de control</div>
      </header>

      <main className="home__main">
        <div className="home__hero">
          <p className="home__eyebrow">Bienvenido de vuelta</p>
          <h1 className="home__title">
            ¿A qué módulo<br />
            <em>vas hoy?</em>
          </h1>
          <p className="home__subtitle">
            Selecciona un módulo para comenzar a trabajar.
          </p>
        </div>

        <div className="home__grid">
          {modules.map((mod, i) => (
            <button
              key={mod.id}
              className="module-card"
              style={{ '--accent': mod.accent, '--delay': `${i * 0.1}s` } as React.CSSProperties}
              onClick={() => navigate(mod.path)}
            >
              <div className="module-card__glow" />
              <div className="module-card__top">
                <div className="module-card__icon">{mod.icon}</div>
                <div className="module-card__stat">
                  <span className="module-card__stat-num">{mod.stat}</span>
                  <span className="module-card__stat-label">{mod.statLabel}</span>
                </div>
              </div>
              <div className="module-card__body">
                <h2 className="module-card__title">{mod.title}</h2>
                <p className="module-card__desc">{mod.description}</p>
              </div>
              <div className="module-card__footer">
                <span>Abrir módulo</span>
                <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 8h10M9 4l4 4-4 4" />
                </svg>
              </div>
            </button>
          ))}
        </div>
      </main>
    </div>
  )
}