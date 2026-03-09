import { NavLink, useNavigate } from 'react-router-dom'
import type { ReactNode } from 'react'
import './DashboardLayout.css'

interface NavItem {
  path: string
  label: string
  accent: string
  icon: ReactNode
}

const navItems: NavItem[] = [
  {
    path: '/productos',
    label: 'Productos',
    accent: '#F97316',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5M10 11.25h4M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z" />
      </svg>
    ),
  },
  {
    path: '/facturas',
    label: 'Facturas',
    accent: '#6366F1',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
      </svg>
    ),
  },
  {
    path: '/usuarios',
    label: 'Usuarios',
    accent: '#10B981',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" />
      </svg>
    ),
  },
]

interface DashboardLayoutProps {
  children: ReactNode
  accent?: string
}

export default function DashboardLayout({ children, accent = '#6366F1' }: DashboardLayoutProps) {
  const navigate = useNavigate()

  return (
    <div className="dl">
      <aside className="dl__sidebar">
        <button className="dl__logo" onClick={() => navigate('/')}>
          <span className="dl__logo-mark">◈</span>
          <span className="dl__logo-text">AdminPanel</span>
        </button>

        <nav className="dl__nav">
          <p className="dl__nav-label">Módulos</p>
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                'dl__nav-item' + (isActive ? ' dl__nav-item--active' : '')
              }
              style={{ '--item-accent': item.accent } as React.CSSProperties}
            >
              <span className="dl__nav-icon">{item.icon}</span>
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="dl__sidebar-footer">
          <div className="dl__avatar">A</div>
          <div>
            <p className="dl__avatar-name">Admin</p>
            <p className="dl__avatar-role">Administrador</p>
          </div>
        </div>
      </aside>

      {/* Contenido */}
      <main className="dl__main" style={{ '--page-accent': accent } as React.CSSProperties}>
        <div className="dl__main-glow" />
        {children}
      </main>
    </div>
  )
}
