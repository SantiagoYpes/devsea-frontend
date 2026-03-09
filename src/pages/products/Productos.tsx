import DashboardLayout from '../../layouts/DashboardLayout'
import './Productos.css'

interface Producto {
  id: string
  nombre: string
  categoria: string
  precio: number
  stock: number
  estado: 'activo' | 'agotado' | 'borrador'
}

const productos: Producto[] = [
  { id: 'P001', nombre: 'Laptop Pro 15"',     categoria: 'Electrónica',   precio: 1299.99, stock: 24,  estado: 'activo'  },
  { id: 'P002', nombre: 'Teclado Mecánico',   categoria: 'Periféricos',   precio: 149.99,  stock: 0,   estado: 'agotado' },
  { id: 'P003', nombre: 'Monitor 4K 27"',     categoria: 'Electrónica',   precio: 499.99,  stock: 12,  estado: 'activo'  },
  { id: 'P004', nombre: 'Silla Ergonómica',   categoria: 'Mobiliario',    precio: 349.00,  stock: 7,   estado: 'activo'  },
  { id: 'P005', nombre: 'Auriculares BT',     categoria: 'Periféricos',   precio: 89.99,   stock: 45,  estado: 'activo'  },
  { id: 'P006', nombre: 'Webcam HD',          categoria: 'Periféricos',   precio: 69.99,   stock: 3,   estado: 'borrador'},
  { id: 'P007', nombre: 'Hub USB-C 7 en 1',   categoria: 'Accesorios',    precio: 59.99,   stock: 31,  estado: 'activo'  },
  { id: 'P008', nombre: 'Mousepad XL',        categoria: 'Accesorios',    precio: 29.99,   stock: 0,   estado: 'agotado' },
]

const estadoBadge: Record<Producto['estado'], { label: string; cls: string }> = {
  activo:   { label: 'Activo',   cls: 'badge--green'  },
  agotado:  { label: 'Agotado',  cls: 'badge--red'    },
  borrador: { label: 'Borrador', cls: 'badge--gray'   },
}

export default function Productos() {
  return (
    <DashboardLayout accent="#F97316">
      <div className="page-header">
        <div>
          <p className="page-eyebrow">Módulo</p>
          <h1 className="page-title">Productos</h1>
        </div>
        <button className="btn-primary" style={{ '--btn-color': '#F97316' } as React.CSSProperties}>
          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" d="M8 3v10M3 8h10" />
          </svg>
          Nuevo producto
        </button>
      </div>

      {/* Stats */}
      <div className="stats-row">
        {[
          { label: 'Total productos', value: '248',    sub: '+12 este mes' },
          { label: 'Activos',         value: '204',    sub: '82% del total' },
          { label: 'Agotados',        value: '18',     sub: 'Requieren stock' },
          { label: 'Valor inventario',value: '$84.2k', sub: 'Precio costo' },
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
          <h2 className="table-card__title">Listado de productos</h2>
          <div className="table-search">
            <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5">
              <circle cx="9" cy="9" r="6" /><path strokeLinecap="round" d="M15 15l3 3" />
            </svg>
            <input type="text" placeholder="Buscar producto..." />
          </div>
        </div>

        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Nombre</th>
                <th>Categoría</th>
                <th>Precio</th>
                <th>Stock</th>
                <th>Estado</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {productos.map((p) => (
                <tr key={p.id}>
                  <td className="table__id">{p.id}</td>
                  <td className="table__name">{p.nombre}</td>
                  <td>{p.categoria}</td>
                  <td className="table__price">${p.precio.toFixed(2)}</td>
                  <td className={p.stock === 0 ? 'table__stock--empty' : ''}>{p.stock}</td>
                  <td>
                    <span className={`badge ${estadoBadge[p.estado].cls}`}>
                      {estadoBadge[p.estado].label}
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
