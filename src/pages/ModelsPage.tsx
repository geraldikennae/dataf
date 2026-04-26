import { useState } from 'react'
import { type Page } from '../App'
import { MOCK_MODELS, FRAMEWORK_COLORS } from '../data/mock'

interface ModelsPageProps {
  setPage: (p: Page) => void
}

export default function ModelsPage({ setPage: _setPage }: ModelsPageProps) {
  const [search, setSearch] = useState('')
  const [activeFramework, setActiveFramework] = useState('All')

  const filtered = MOCK_MODELS.filter(m =>
    (activeFramework === 'All' || m.framework === activeFramework) &&
    (search === '' || m.title.toLowerCase().includes(search.toLowerCase()) || m.author.toLowerCase().includes(search.toLowerCase()))
  )

  return (
    <div style={{ maxWidth: 1100, margin: '0 auto', padding: '32px 24px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 28, flexWrap: 'wrap', gap: 12 }}>
        <div>
          <h1 style={{ fontSize: 26, fontWeight: 700, margin: '0 0 4px', color: 'var(--fg)' }}>Models</h1>
          <p style={{ fontSize: 13, color: 'var(--fg-muted)', margin: 0 }}>Discover and use pre-trained models for your projects.</p>
        </div>
        <button style={{ background: '#1565C0', color: '#fff', border: 'none', borderRadius: 6, padding: '9px 16px', fontSize: 13, fontWeight: 500, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6 }}>
          + New Model
        </button>
      </div>

      {/* Search + framework filter */}
      <div style={{ display: 'flex', gap: 10, marginBottom: 24, flexWrap: 'wrap' }}>
        <div style={{ position: 'relative', flex: 1, maxWidth: 380 }}>
          <svg viewBox="0 0 24 24" width={13} height={13} stroke="#94a3b8" fill="none" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" style={{ position: 'absolute', left: 9, top: '50%', transform: 'translateY(-50%)' }}>
            <circle cx={11} cy={11} r={8} />
            <line x1={21} y1={21} x2={16.65} y2={16.65} />
          </svg>
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search models..."
            style={{ width: '100%', padding: '8px 12px 8px 30px', border: '1px solid var(--border)', borderRadius: 6, fontSize: 13, boxSizing: 'border-box', outline: 'none', background: 'var(--bg-card)', color: 'var(--fg)' }}
          />
        </div>
        {['All', 'PyTorch', 'TensorFlow', 'JAX'].map(f => (
          <button
            key={f}
            onClick={() => setActiveFramework(f)}
            style={{
              padding: '8px 14px', border: '1px solid var(--border)', borderRadius: 6,
              background: activeFramework === f ? '#e3f2fd' : 'var(--bg-card)',
              color: activeFramework === f ? '#1565C0' : 'var(--fg-muted)',
              fontSize: 12, fontWeight: activeFramework === f ? 600 : 400, cursor: 'pointer',
            }}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Model grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(240px,1fr))', gap: 16 }}>
        {filtered.map(model => {
          const fc = FRAMEWORK_COLORS[model.framework] || { bg: '#f1f5f9', color: '#475569' }
          return (
            <div
              key={model.id}
              style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 8, padding: 18, cursor: 'pointer', transition: 'box-shadow .15s, transform .15s', display: 'flex', flexDirection: 'column', gap: 10 }}
              onMouseEnter={e => { e.currentTarget.style.boxShadow = '0 10px 15px -3px rgba(0,0,0,.08)'; e.currentTarget.style.transform = 'translateY(-2px)' }}
              onMouseLeave={e => { e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.transform = 'none' }}
            >
              {/* Top row */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div style={{ background: '#e3f2fd', borderRadius: 8, padding: 8, display: 'flex' }}>
                  <svg viewBox="0 0 24 24" width={20} height={20} stroke="#1565C0" fill="none" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                    <rect x={2} y={7} width={20} height={14} rx={2} ry={2} />
                    <path d="M16 21V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v16" />
                  </svg>
                </div>
                <span style={{ fontSize: 10, fontWeight: 500, padding: '2px 8px', borderRadius: 4, background: fc.bg, color: fc.color, fontFamily: "'JetBrains Mono',monospace" }}>
                  {model.framework}
                </span>
              </div>
              {/* Title + author */}
              <div>
                <div style={{ fontWeight: 600, fontSize: 14, color: 'var(--fg)', marginBottom: 2 }}>{model.title}</div>
                <div style={{ fontSize: 11, color: 'var(--fg-subtle)' }}>by {model.author}</div>
              </div>
              {/* Description */}
              <div style={{ fontSize: 12, color: 'var(--fg-muted)', lineHeight: 1.5, display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden', flex: 1 }}>
                {model.description}
              </div>
              {/* Stats */}
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: 'var(--fg-subtle)', paddingTop: 8, borderTop: '1px solid var(--border)' }}>
                <span>↓ {model.downloads}</span>
                <span>👍 {model.likes}</span>
                <span>{model.updated}</span>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
