import { useState } from 'react'
import * as XLSX from 'xlsx'
import './InvoiceViewer.css'

// ── Columnas útiles (índices 0-based de la hoja rptRFQOut) ──
// A=0  B=1  C=2  D=3  E=4  F=5  G=6  H=7  I=8  J=9  K=10  L=11  M=12  N=13  O=14  P=15  Q=16  R=17
const COLUMNS = [
  { key: 'category',     label: 'Categoría',         col: 0  },
  { key: 'description',  label: 'Descripción',        col: 1  },
  { key: 'oclCode',      label: 'OCL Code',           col: 2  },
  { key: 'vscCode',      label: 'VSC Code',           col: 3  },
  { key: 'expiry',       label: 'Expiry Date',        col: 4  },
  { key: 'qty',          label: 'Qty',                col: 5  },
  { key: 'uom',          label: 'UOM',                col: 6  },
  { key: 'package',      label: 'Package',            col: 10 },
  { key: 'pkgSize',      label: 'Pkg Size',           col: 11 },
  { key: 'metric',       label: 'Metric',             col: 12 },
  { key: 'brand',        label: 'Brand',              col: 13 },
  { key: 'unitCost',     label: 'Unit Cost',          col: 14 },
  { key: 'comments',     label: 'Comments',           col: 15 },
  { key: 'totalCost',    label: 'Total Cost',         col: 17 },
] as const

interface InvoiceMeta {
  quotationNo: string
  quotationDate: string
  etaDate: string
  loadingPort: string
  vessel: string
}

interface InvoiceRow {
  [key: string]: string | number | null
}

interface InvoiceViewerProps {
  endpoint: string
}

const parseDate = (val: unknown): string => {
  if (!val) return '—'
  if (val instanceof Date) return val.toLocaleDateString('es-CO', { day: '2-digit', month: 'short', year: 'numeric' })
  if (typeof val === 'number') {
    // Excel serial date
    const date = XLSX.SSF.parse_date_code(val)
    return `${String(date.d).padStart(2,'0')} ${['','Ene','Feb','Mar','Abr','May','Jun','Jul','Ago','Sep','Oct','Nov','Dic'][date.m]} ${date.y}`
  }
  return String(val)
}

const cellVal = (row: unknown[], col: number): string | number | null => {
  const v = row[col]
  if (v === undefined || v === null || v === '') return null
  // Ignorar fórmulas que empiezan con == (vienen como string en algunas versiones)
  if (typeof v === 'string' && v.startsWith('=')) return null
  return v as string | number
}

export default function InvoiceViewer({ endpoint }: InvoiceViewerProps) {
  const [meta, setMeta]     = useState<InvoiceMeta | null>(null)
  const [rows, setRows]     = useState<InvoiceRow[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError]   = useState<string | null>(null)
  const [loaded, setLoaded] = useState(false)

  const fetchAndParse = async () => {
    try {
      setLoading(true)
      setError(null)

      const res = await fetch(endpoint, { credentials: 'include' })
      if (!res.ok) throw new Error(`Error ${res.status}: ${res.statusText}`)

      const buffer = await res.arrayBuffer()

      const wb = XLSX.read(buffer, {
        type: 'array',
        cellDates: true,   // convierte seriales de fecha a Date
        cellFormula: false // ignora fórmulas, toma el valor cacheado
      })

      const sheet = wb.Sheets['rptRFQOut']
      if (!sheet) throw new Error('No se encontró la hoja "rptRFQOut" en el documento.')

      // sheet_to_json con header:1 → array de arrays
      const raw = XLSX.utils.sheet_to_json<unknown[]>(sheet, {
        header: 1,
        defval: null,
        blankrows: false,
      })

      // ── Metadata (filas 4-8, índice 0-based) ──
      const parsedMeta: InvoiceMeta = {
        quotationNo:   String(raw[4]?.[2] ?? '—'),
        quotationDate: parseDate(raw[5]?.[2]),
        etaDate:       parseDate(raw[6]?.[2]),
        loadingPort:   String(raw[7]?.[2] ?? '—'),
        vessel:        String(raw[8]?.[2] ?? '—'),
      }

      // ── Filas de datos (desde fila 13, índice 0-based) ──
      // Encabezados en fila 12 (índice), datos desde fila 13
      const dataRows: InvoiceRow[] = []
      for (let i = 13; i < raw.length; i++) {
        const row = raw[i] as unknown[]
        // Si la primera celda está vacía, es fila de totales o vacía → parar
        if (!row || !row[0]) continue

        const entry: InvoiceRow = {}
        for (const col of COLUMNS) {
          entry[col.key] = cellVal(row, col.col)
        }
        dataRows.push(entry)
      }

      setMeta(parsedMeta)
      setRows(dataRows)
      setLoaded(true)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error desconocido')
    } finally {
      setLoading(false)
    }
  }

  const handleDownload = async () => {
    const res  = await fetch(endpoint, { credentials: 'include' })
    const blob = await res.blob()
    const url  = URL.createObjectURL(blob)
    const a    = document.createElement('a')
    a.href     = url
    a.download = 'invoice.xlsx'
    a.click()
    URL.revokeObjectURL(url)
  }

  const totalCost = rows.reduce((sum, r) => {
    const v = r['totalCost']
    return sum + (typeof v === 'number' ? v : 0)
  }, 0)

  return (
    <div className="iv">
      {/* Header */}
      <div className="iv__header">
        <div>
          <h2 className="iv__title">Cotización de Factura</h2>
          {meta && <p className="iv__subtitle">RFQ {meta.quotationNo} · {meta.vessel}</p>}
        </div>
        <div className="iv__actions">
          {loaded && (
            <button className="iv__btn iv__btn--ghost" onClick={handleDownload}>
              <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 16h14M10 3v10m0 0l-4-4m4 4l4-4"/>
              </svg>
              Descargar Excel
            </button>
          )}
          <button className="iv__btn iv__btn--primary" onClick={fetchAndParse} disabled={loading}>
            {loading
              ? <span className="iv__spinner" />
              : <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h5M16 16v-5h-5M4.07 15A8 8 0 1016 5.07"/>
                </svg>
            }
            {loaded ? 'Recargar' : 'Cargar factura'}
          </button>
        </div>
      </div>

      {/* Estado vacío */}
      {!loaded && !loading && !error && (
        <div className="iv__empty">
          <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.2">
            <rect x="8" y="4" width="32" height="40" rx="3"/>
            <path strokeLinecap="round" d="M16 16h16M16 24h16M16 32h10"/>
          </svg>
          <p>Haz clic en <strong>Cargar factura</strong> para visualizar el documento.</p>
        </div>
      )}

      {/* Cargando */}
      {loading && (
        <div className="iv__state">
          <div className="iv__spinner iv__spinner--lg"/>
          <p>Descargando y procesando el documento...</p>
        </div>
      )}

      {/* Error */}
      {!loading && error && (
        <div className="iv__state iv__state--error">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v4m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/>
          </svg>
          <p>{error}</p>
          <button className="iv__btn iv__btn--primary" onClick={fetchAndParse}>Reintentar</button>
        </div>
      )}

      {/* Contenido */}
      {!loading && !error && loaded && (
        <>
          {/* Metadata cards */}
          {meta && (
            <div className="iv__meta">
              {[
                { label: 'RFQ No.',        value: meta.quotationNo   },
                { label: 'Fecha',          value: meta.quotationDate },
                { label: 'ETA',            value: meta.etaDate       },
                { label: 'Puerto',         value: meta.loadingPort   },
                { label: 'Buque',          value: meta.vessel        },
              ].map(m => (
                <div key={m.label} className="iv__meta-card">
                  <p className="iv__meta-label">{m.label}</p>
                  <p className="iv__meta-value">{m.value}</p>
                </div>
              ))}
            </div>
          )}

          {/* Tabla */}
          <div className="iv__table-wrap">
            <table className="iv__table">
              <thead>
                <tr>
                  <th>#</th>
                  {COLUMNS.map(c => <th key={c.key}>{c.label}</th>)}
                </tr>
              </thead>
              <tbody>
                {rows.map((row, i) => (
                  <tr key={i}>
                    <td className="iv__rownum">{i + 1}</td>
                    {COLUMNS.map(c => (
                      <td key={c.key} className={
                        c.key === 'description' ? 'iv__td--desc'
                        : c.key === 'unitCost' || c.key === 'totalCost' ? 'iv__td--num'
                        : c.key === 'qty' ? 'iv__td--num'
                        : ''
                      }>
                        {row[c.key] ?? '—'}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Footer con totales */}
          <div className="iv__footer">
            <span>{rows.length} ítems</span>
            <span className="iv__total">
              Grand Total: <strong>${totalCost.toLocaleString('en-US', { minimumFractionDigits: 2 })}</strong>
            </span>
          </div>
        </>
      )}
    </div>
  )
}