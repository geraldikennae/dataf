import { useState } from 'react'
import { type Page } from '../App'
import DatasetCard from '../components/DatasetCard'
import { MOCK_DATASETS } from '../data/mock'

interface SearchPageProps {
  setPage: (p: Page) => void
}

export default function SearchPage({ setPage }: SearchPageProps) {
  const [query, setQuery] = useState('')
  const [activeFormat, setActiveFormat] = useState('All')
  const formats = ['All', 'CSV', 'JSON', 'Parquet', 'SQL']
  const topics = ['climate', 'finance', 'genomics', 'nlp', 'mobility', 'satellite']

  const filtered = MOCK_DATASETS.filter(ds =>
    (activeFormat === 'All' || ds.format === activeFormat) &&
    (query === '' || ds.title.toLowerCase().includes(query.toLowerCase()) || ds.tags.some(t => t.includes(query.toLowerCase())))
  )

  return (
    <div style={{ maxWidth: 1100, margin: '0 auto', padding: '32px 24px', display: 'grid', gridTemplateColumns: '220px 1fr', gap: 32 }}>
      {/* Sidebar */}
      <aside>
        <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 8, padding: 16, marginBottom: 14 }}>
          <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--fg-subtle)', textTransform: 'uppercase', letterSpacing: '.06em', marginBottom: 10 }}>
            Format
          </div>
          {formats.map(f => (
            <button
              key={f}
              onClick={() => setActiveFormat(f)}
              style={{
                display: 'block', width: '100%', textAlign: 'left',
                padding: '6px 10px', borderRadius: 6, border: 'none', marginBottom: 2,
                background: activeFormat === f ? '#e3f2fd' : 'transparent',
                color: activeFormat === f ? '#1565C0' : 'var(--fg-muted)',
                fontSize: 13, fontWeight: activeFormat === f ? 600 : 400,
                cursor: 'pointer',
              }}
            >
              {f}
            </button>
          ))}
        </div>
        <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 8, padding: 16 }}>
          <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--fg-subtle)', textTransform: 'uppercase', letterSpacing: '.06em', marginBottom: 10 }}>
            Topics
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
            {topics.map(t => (
              <button
                key={t}
                onClick={() => setQuery(t)}
                style={{ padding: '3px 10px', borderRadius: 9999, border: '1px solid var(--border)', background: 'var(--bg-muted)', color: 'var(--fg-muted)', fontSize: 11, cursor: 'pointer' }}
              >
                #{t}
              </button>
            ))}
          </div>
        </div>
      </aside>

      {/* Results */}
      <div>
        <div style={{ display: 'flex', gap: 10, marginBottom: 20 }}>
          <div style={{ position: 'relative', flex: 1 }}>
            <svg viewBox="0 0 24 24" width={14} height={14} stroke="#94a3b8" fill="none" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)' }}>
              <circle cx={11} cy={11} r={8} />
              <line x1={21} y1={21} x2={16.65} y2={16.65} />
            </svg>
            <input
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Search datasets..."
              style={{ width: '100%', padding: '9px 12px 9px 34px', border: '1px solid var(--border)', borderRadius: 6, fontSize: 13, boxSizing: 'border-box', outline: 'none', background: 'var(--bg-card)', color: 'var(--fg)' }}
            />
          </div>
          <button style={{ padding: '9px 14px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--bg-card)', color: 'var(--fg)', fontSize: 13, cursor: 'pointer' }}>Newest</button>
          <button style={{ padding: '9px 14px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--bg-card)', color: 'var(--fg)', fontSize: 13, cursor: 'pointer' }}>Most Downloaded</button>
        </div>

        <div style={{ fontSize: 12, color: 'var(--fg-subtle)', marginBottom: 14 }}>{filtered.length} datasets</div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(280px,1fr))', gap: 16 }}>
          {filtered.map(ds => (
            <DatasetCard
              key={ds.id}
              dataset={ds}
              onClick={() => setPage(`dataset-${ds.id}`)}
            />
          ))}
        </div>
        {filtered.length === 0 && (
          <div style={{ textAlign: 'center', padding: '60px 0', color: 'var(--fg-subtle)', fontSize: 14 }}>
            No datasets match your search.
          </div>
        )}
      </div>
    </div>
  )
}
