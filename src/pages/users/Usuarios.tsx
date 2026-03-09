import DashboardLayout from '../../layouts/DashboardLayout'
import './Usuarios.css'

interface Usuario {
  id: string
  nombre: string
  email: string
  rol: 'Admin' | 'Editor' | 'Viewer'
  ultimoAcceso: string
  estado: 'activo' | 'inactivo'
}

const usuarios: Usuario[] = [
  { id: 'U001', nombre: 'Ana García',      email: 'ana@empresa.com',      rol: 'Admin',  ultimoAcceso: 'Hace 2 min',   estado: 'activo'   },
  { id: 'U002', nombre: 'Carlos Mendez',   email: 'carlos@empresa.com',   rol: 'Editor', ultimoAcceso: 'Hace 1 hora',  estado: 'activo'   },
  { id: 'U003', nombre: 'Laura Torres',    email: 'laura@empresa.com',    rol: 'Viewer', ultimoAcceso: 'Hace 3 horas', estado: 'activo'   },
  { id: 'U004', nombre: 'Mateo Ríos',      email: 'mateo@empresa.com',    rol: 'Editor', ultimoAcceso: 'Ayer',          estado: 'activo'   },
  { id: 'U005', nombre: 'Sofía Castro',    email: 'sofia@empresa.com',    rol: 'Viewer', ultimoAcceso: 'Hace 3 días',  estado: 'inactivo' },
  { id: 'U006', nombre: 'Diego Herrera',   email: 'diego@empresa.com',    rol: 'Admin',  ultimoAcceso: 'Hace 5 días',  estado: 'activo'   },
  { id: 'U007', nombre: 'Valentina Cruz',  email: 'vale@empresa.com',     rol: 'Viewer', ultimoAcceso: 'Hace 2 sem',   estado: 'inactivo' },
]

const rolBadge: Record<Usuario['rol'], string> = {
  Admin:  'badge--indigo',
  Editor: 'badge--yellow',
  Viewer: 'badge--gray',
}

function Initials({ name }: { name: string }) {
  const parts = name.split(' ')
  return <>{parts[0][0]}{parts[1]?.[0] ?? ''}</>
}

export default function Usuarios() {
  const activos = usuarios.filter(u => u.estado === 'activo').length

  return (
    <DashboardLayout accent="#0EA5E9">
      <div className="page-header">
        <div>
          <p className="page-eyebrow">Módulo</p>
          <h1 className="page-title">Usuarios</h1>
        </div>
        <button className="btn-primary" style={{ '--btn-color': '#0EA5E9' } as React.CSSProperties}>
          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" d="M8 3v10M3 8h10" />
          </svg>
          Invitar usuario
        </button>
      </div>

      {/* Stats */}
      <div className="stats-row">
        {[
          { label: 'Total usuarios',   value: String(usuarios.length), sub: 'Registrados' },
          { label: 'Activos',          value: String(activos),          sub: 'En la plataforma' },
          { label: 'Administradores',  value: String(usuarios.filter(u => u.rol === 'Admin').length), sub: 'Acceso total' },
          { label: 'Inactivos',        value: String(usuarios.length - activos), sub: 'Sin actividad reciente' },
        ].map((s) => (
          <div key={s.label} className="stat-card">
            <p className="stat-card__value">{s.value}</p>
            <p className="stat-card__label">{s.label}</p>
            <p className="stat-card__sub">{s.sub}</p>
          </div>
        ))}
      </div>

      {/* Tabla */}
      <div className="table-card">
        <div className="table-card__header">
          <h2 className="table-card__title">Equipo</h2>
          <div className="table-search">
            <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5">
              <circle cx="9" cy="9" r="6" /><path strokeLinecap="round" d="M15 15l3 3" />
            </svg>
            <input type="text" placeholder="Buscar usuario..." />
          </div>
        </div>

        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr>
                <th>Usuario</th>
                <th>Email</th>
                <th>Rol</th>
                <th>Último acceso</th>
                <th>Estado</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {usuarios.map((u) => (
                <tr key={u.id}>
                  <td>
                    <div className="user-cell">
                      <div className="user-avatar">
                        <Initials name={u.nombre} />
                      </div>
                      <span className="table__name">{u.nombre}</span>
                    </div>
                  </td>
                  <td>{u.email}</td>
                  <td>
                    <span className={`badge ${rolBadge[u.rol]}`}>{u.rol}</span>
                  </td>
                  <td>{u.ultimoAcceso}</td>
                  <td>
                    <span className={`badge ${u.estado === 'activo' ? 'badge--green' : 'badge--gray'}`}>
                      {u.estado === 'activo' ? 'Activo' : 'Inactivo'}
                    </span>
                  </td>
                  <td>
                    <button className="table__action">
                      <svg viewBox="0 0 20 20" fill="currentColor">
                        <circle cx="10" cy="4" r="1.5"/><circle cx="10" cy="10" r="1.5"/><circle cx="10" cy="16" r="1.5"/>
                      </svg>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </DashboardLayout>
  )
}