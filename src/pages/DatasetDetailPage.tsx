import { useState } from 'react'
import { type Page } from '../App'
import { MOCK_DATASETS, FORMAT_COLORS } from '../data/mock'

interface DatasetDetailPageProps {
  datasetId: number
  setPage: (p: Page) => void
}

const columns = [
  { name: 'station_id', type: 'VARCHAR', description: 'Unique weather station identifier' },
  { name: 'latitude', type: 'FLOAT', description: 'Station latitude in decimal degrees' },
  { name: 'longitude', type: 'FLOAT', description: 'Station longitude in decimal degrees' },
  { name: 'timestamp', type: 'TIMESTAMP', description: 'Measurement datetime (UTC)' },
  { name: 'temperature_c', type: 'FLOAT', description: 'Air temperature in Celsius' },
  { name: 'precipitation_mm', type: 'FLOAT', description: 'Precipitation in millimeters' },
]

const previewRows = [
  ['WS-00412', '51.5074', '-0.1278', '2024-01-01 00:00', '8.3', '0.0'],
  ['WS-00412', '51.5074', '-0.1278', '2024-01-01 01:00', '7.9', '0.2'],
  ['WS-00413', '48.8566', '2.3522',  '2024-01-01 00:00', '5.1', '1.4'],
]

const tabs = [
  { id: 'preview', label: 'Data Preview' },
  { id: 'columns', label: `Columns (${columns.length})` },
  { id: 'metadata', label: 'Metadata' },
]

export default function DatasetDetailPage({ datasetId, setPage }: DatasetDetailPageProps) {
  const [activeTab, setActiveTab] = useState('preview')
  const dataset = MOCK_DATASETS.find(d => d.id === datasetId) || MOCK_DATASETS[0]
  const fmt = FORMAT_COLORS[dataset.format] || { bg: '#f1f5f9', color: '#475569' }

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)', paddingBottom: 48 }}>
      {/* Header */}
      <div style={{ background: 'var(--bg-card)', borderBottom: '1px solid var(--border)' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', padding: '28px 24px' }}>
          {/* Breadcrumb */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 16, fontSize: 12, color: 'var(--fg-subtle)' }}>
            <button onClick={() => setPage('search')} style={{ background: 'none', border: 'none', color: '#1565C0', cursor: 'pointer', fontSize: 12, padding: 0 }}>Datasets</button>
            <span>/</span>
            <span>{dataset.author}</span>
            <span>/</span>
            <span style={{ color: 'var(--fg-muted)' }}>{dataset.title}</span>
          </div>

          <div style={{ display: 'flex', gap: 32, flexWrap: 'wrap' }}>
            {/* Left */}
            <div style={{ flex: 1, minWidth: 280 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12, flexWrap: 'wrap' }}>
                <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 10, fontWeight: 500, padding: '2px 8px', borderRadius: 4, background: fmt.bg, color: fmt.color }}>{dataset.format}</span>
                <span style={{ fontSize: 11, color: 'var(--fg-subtle)' }}>Updated {new Date(dataset.updatedAt).toLocaleDateString()}</span>
                <span style={{ fontSize: 11, background: 'var(--bg-muted)', color: 'var(--fg-muted)', padding: '2px 8px', borderRadius: 9999 }}>Public</span>
              </div>
              <h1 style={{ fontSize: 26, fontWeight: 700, margin: '0 0 10px', letterSpacing: '-0.02em', color: 'var(--fg)' }}>{dataset.title}</h1>
              <p style={{ fontSize: 14, color: 'var(--fg-muted)', margin: '0 0 14px', lineHeight: 1.6 }}>{dataset.description}</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {dataset.tags.map(t => (
                  <span key={t} style={{ fontSize: 11, background: 'var(--bg-muted)', border: '1px solid var(--border)', color: 'var(--fg-muted)', padding: '3px 10px', borderRadius: 9999 }}>#{t}</span>
                ))}
              </div>
            </div>

            {/* Right: actions */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, minWidth: 180 }}>
              <button style={{ background: '#1565C0', color: '#fff', border: 'none', borderRadius: 8, padding: '12px 20px', fontSize: 14, fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 8, justifyContent: 'center', boxShadow: '0 4px 12px rgba(21,101,192,.25)' }}>
                <svg viewBox="0 0 24 24" width={15} height={15} stroke="#fff" fill="none" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" />
                  <line x1={12} y1={15} x2={12} y2={3} />
                </svg>
                Download ({dataset.size})
              </button>
              <div style={{ display: 'flex', gap: 8 }}>
                <button style={{ flex: 1, background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 6, padding: '8px 12px', fontSize: 12, cursor: 'pointer', color: 'var(--fg)' }}>
                  ★ {dataset.rating}
                </button>
                <button style={{ flex: 1, background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 6, padding: '8px 12px', fontSize: 12, cursor: 'pointer', color: 'var(--fg)' }}>
                  Share
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Body */}
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '24px', display: 'grid', gridTemplateColumns: '1fr 280px', gap: 28 }}>
        {/* Main */}
        <div>
          {/* Tab bar */}
          <div style={{ borderBottom: '1px solid var(--border)', display: 'flex', marginBottom: 20 }}>
            {tabs.map(t => (
              <button
                key={t.id}
                onClick={() => setActiveTab(t.id)}
                style={{
                  padding: '10px 16px', border: 'none', background: 'none', cursor: 'pointer',
                  fontSize: 13, fontWeight: 500,
                  color: activeTab === t.id ? '#1565C0' : 'var(--fg-muted)',
                  borderBottom: activeTab === t.id ? '2px solid #1565C0' : '2px solid transparent',
                  marginBottom: -1, transition: 'color .15s',
                }}
              >
                {t.label}
              </button>
            ))}
          </div>

          {/* Tab: Preview */}
          {activeTab === 'preview' && (
            <div style={{ overflowX: 'auto', borderRadius: 8, border: '1px solid var(--border)' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12, fontFamily: "'JetBrains Mono',monospace" }}>
                <thead>
                  <tr style={{ background: 'var(--bg-muted)', borderBottom: '1px solid var(--border)' }}>
                    {columns.map(c => (
                      <th key={c.name} style={{ padding: '10px 14px', textAlign: 'left', fontSize: 11, fontWeight: 600, color: 'var(--fg-muted)', whiteSpace: 'nowrap' }}>{c.name}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {previewRows.map((row, i) => (
                    <tr key={i} style={{ borderBottom: i < previewRows.length - 1 ? '1px solid var(--border)' : 'none', background: i % 2 === 0 ? 'var(--bg-card)' : 'var(--bg)' }}>
                      {row.map((cell, j) => (
                        <td key={j} style={{ padding: '9px 14px', color: 'var(--fg-muted)' }}>{cell}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Tab: Columns */}
          {activeTab === 'columns' && (
            <div style={{ border: '1px solid var(--border)', borderRadius: 8, overflow: 'hidden' }}>
              {columns.map((col, i) => (
                <div key={col.name} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 16px', borderBottom: i < columns.length - 1 ? '1px solid var(--border)' : 'none', background: 'var(--bg-card)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <div style={{ background: 'var(--bg-muted)', borderRadius: 6, padding: 7, display: 'flex' }}>
                      <svg viewBox="0 0 24 24" width={14} height={14} stroke="var(--fg-subtle)" fill="none" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                        <ellipse cx={12} cy={5} rx={9} ry={3} />
                        <path d="M3 5v14c0 1.66 4.03 3 9 3s9-1.34 9-3V5" />
                        <path d="M3 12c0 1.66 4.03 3 9 3s9-1.34 9-3" />
                      </svg>
                    </div>
                    <div>
                      <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 12, fontWeight: 500, color: 'var(--fg)' }}>{col.name}</div>
                      <div style={{ fontSize: 12, color: 'var(--fg-subtle)', marginTop: 1 }}>{col.description}</div>
                    </div>
                  </div>
                  <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 11, background: 'var(--bg-muted)', color: 'var(--fg-muted)', padding: '3px 8px', borderRadius: 4 }}>{col.type}</span>
                </div>
              ))}
            </div>
          )}

          {/* Tab: Metadata */}
          {activeTab === 'metadata' && (
            <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 8, padding: 20 }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
                {[['Source', 'International Data Consortium'], ['License', 'CC BY 4.0'], ['Format', dataset.format], ['Size', dataset.size], ['Rows', '2,847,392'], ['Columns', String(columns.length)]].map(([label, val]) => (
                  <div key={label}>
                    <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--fg-subtle)', marginBottom: 4 }}>{label}</div>
                    <div style={{ fontSize: 13, color: 'var(--fg-muted)' }}>{val}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 8, padding: 18 }}>
            <div style={{ fontWeight: 600, fontSize: 13, marginBottom: 14, color: 'var(--fg)' }}>About this dataset</div>
            {[['Views', dataset.views.toLocaleString()], ['Downloads', dataset.downloads.toLocaleString()], ['Rating', '★ ' + dataset.rating]].map(([label, val], i) => (
              <div key={label}>
                {i > 0 && <div style={{ height: 1, background: 'var(--border)', margin: '10px 0' }} />}
                <div style={{ fontSize: 11, color: 'var(--fg-subtle)', marginBottom: 2 }}>{label}</div>
                <div style={{ fontSize: 14, fontWeight: 500, color: 'var(--fg)' }}>{val}</div>
              </div>
            ))}
            <div style={{ height: 1, background: 'var(--border)', margin: '10px 0' }} />
            <div style={{ fontSize: 11, color: 'var(--fg-subtle)', marginBottom: 6 }}>Maintainer</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div style={{ width: 30, height: 30, borderRadius: 9999, background: '#e3f2fd', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 700, color: '#1565C0' }}>
                {dataset.author.slice(0, 2).toUpperCase()}
              </div>
              <span style={{ fontSize: 12, fontWeight: 500, color: 'var(--fg)' }}>{dataset.author}</span>
            </div>
          </div>

          <div style={{ background: '#e3f2fd', border: '1px solid #bbdefb', borderRadius: 8, padding: 16 }}>
            <div style={{ fontWeight: 600, fontSize: 13, color: '#1565C0', marginBottom: 6 }}>API Access</div>
            <div style={{ fontSize: 12, color: '#1976D2', marginBottom: 10, lineHeight: 1.5 }}>
              Access this dataset programmatically via our REST API.
            </div>
            <div style={{ background: '#fff', border: '1px solid #bbdefb', borderRadius: 4, padding: '8px 10px', fontFamily: "'JetBrains Mono',monospace", fontSize: 11, color: '#475569', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              GET /api/v1/datasets/{dataset.id}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
