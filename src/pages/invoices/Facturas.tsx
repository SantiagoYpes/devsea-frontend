import { useEffect, useState } from 'react'
import InvoiceViewer from '../../components/excelviewer/InvoiceViewer'
import DashboardLayout from '../../layouts/DashboardLayout'
import './Facturas.css'
import { getPendingInvoices } from '../../api/api'

interface RFQItem {
  RFQOutId: number
  RFQDate: string
  RFQDueDate: string
  CountryName: string
  ISOCode: string
  RequisitionId: number
  RequisitionNo: string
  ETA: string
  RequisitionDate: string
  VesselName: string
  Port: string
  ItemCount: number
  TypeofRequisition: string
  QuotationId: number | null
  RemainingDays: number
  QuotationbtnName: string
}

const formatDate = (iso: string | null) => {
  if (!iso) return '—'
  return new Date(iso).toLocaleDateString('es-CO', {
    day: '2-digit', month: 'short', year: 'numeric',
  })
}
export default function Facturas() {
  const [facturas, setFacturas] = useState<RFQItem[]>([])
  const [loading, setLoading]   = useState(true)
  const [error, setError]       = useState<string | null>(null)

  useEffect(() => {
    const fetchFacturas = async () => {
      try {
        setLoading(true)
        setError(null)

        const res = await getPendingInvoices() 
        setFacturas(res)
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Error desconocido')
      } finally {
        setLoading(false)
      }
    }

    fetchFacturas()
  }, [])

  const pendientes    = facturas.filter(f => f.QuotationId === null).length
  const conCotizacion = facturas.filter(f => f.QuotationId !== null).length

  return (
    <DashboardLayout accent="#3B82F6">
      <div className="page-header">
        <div>
          <p className="page-eyebrow">Módulo</p>
          <h1 className="page-title">Facturas</h1>
        </div>
        <button className="btn-primary" style={{ '--btn-color': '#3B82F6' } as React.CSSProperties}>
          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" d="M8 3v10M3 8h10" />
          </svg>
          Nueva solicitud
        </button>
      </div>


      <div className="stats-row">
        {[
          { label: 'Total RFQs',     value: loading ? '—' : String(facturas.length), sub: 'Solicitudes cargadas' },
          { label: 'Sin cotización', value: loading ? '—' : String(pendientes),      sub: 'Requieren respuesta' },
          { label: 'Con cotización', value: loading ? '—' : String(conCotizacion),   sub: 'En proceso'          },
          { label: 'Países',         value: loading ? '—' : String(new Set(facturas.map(f => f.ISOCode)).size), sub: 'Distintos' },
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
          <h2 className="table-card__title">Solicitudes de cotización (RFQ)</h2>
          <div className="table-search">
            <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5">
              <circle cx="9" cy="9" r="6" /><path strokeLinecap="round" d="M15 15l3 3" />
            </svg>
            <input type="text" placeholder="Buscar RFQ, buque, puerto..." />
          </div>
        </div>

        <div className="table-wrap">

          {/* Cargando */}
          {loading && (
            <div className="table-state">
              <div className="spinner" />
              <p>Cargando solicitudes...</p>
            </div>
          )}

          {/* Error */}
          {!loading && error && (
            <div className="table-state table-state--error">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v4m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
              </svg>
              <p>{error}</p>
              <button
                className="btn-primary"
                style={{ '--btn-color': '#3B82F6' } as React.CSSProperties}
                onClick={() => window.location.reload()}
              >
                Reintentar
              </button>
            </div>
          )}

          {!loading && !error && facturas.length === 0 && (
            <div className="table-state">
              <p>No hay solicitudes disponibles.</p>
            </div>
          )}

          {/* Datos */}
          {!loading && !error && facturas.length > 0 && (
            <table className="table">
              <thead>
                <tr>
                  <th>RFQ ID</th>
                  <th>Requisición</th>
                  <th>Buque</th>
                  <th>Puerto</th>
                  <th>Tipo</th>
                  <th>Items</th>
                  <th>Fecha RFQ</th>
                  <th>Vence</th>
                  <th>ETA</th>
                  <th>Días rest.</th>
                  <th>Estado</th>
                </tr>
              </thead>
              <tbody>
                {facturas.map((f) => (
                  <tr key={f.RFQOutId}>
                    <td className="table__id">#{f.RFQOutId}</td>
                    <td className="table__name">{f.RequisitionNo}</td>
                    <td>{f.VesselName}</td>
                    <td>{f.Port}</td>
                    <td>
                      <span className="badge badge--gray">{f.TypeofRequisition}</span>
                    </td>
                    <td>{f.ItemCount}</td>
                    <td>{formatDate(f.RFQDate)}</td>
                    <td>{formatDate(f.RFQDueDate)}</td>
                    <td>{formatDate(f.ETA)}</td>
                    <td>
                      <span className={`badge ${
                        f.RemainingDays <= 1
                          ? 'badge--red'
                          : f.RemainingDays <= 3
                            ? 'badge--yellow'
                            : 'badge--green'
                      }`}>
                        {f.RemainingDays}d
                      </span>
                    </td>
                    <td>
                      <span className={`badge ${f.QuotationId === null ? 'badge--yellow' : 'badge--indigo'}`}>
                        {f.QuotationId === null ? 'Pendiente' : 'Cotizado'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

        </div>
      </div>

      <div style={{ marginTop: '1.5rem' }}>
        <InvoiceViewer
          endpoint="http://localhost:3000/api/oceanic/exportExcel?reqId=351807"
          
        />
      </div>
    </DashboardLayout>
  )
}