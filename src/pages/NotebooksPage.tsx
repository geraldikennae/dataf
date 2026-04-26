import { useState } from 'react'
import { type Page } from '../App'
import { NOTEBOOKS } from '../data/mock'

interface NotebooksPageProps {
  setPage: (p: Page) => void
}

export default function NotebooksPage({ setPage }: NotebooksPageProps) {
  const [search, setSearch] = useState('')
  const filtered = NOTEBOOKS.filter(n => n.title.toLowerCase().includes(search.toLowerCase()))

  return (
    <div style={{ maxWidth: 900, margin: '0 auto', padding: '32px 24px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 24, flexWrap: 'wrap', gap: 12 }}>
        <div>
          <h1 style={{ fontSize: 26, fontWeight: 700, margin: '0 0 4px', color: 'var(--fg)' }}>Notebooks</h1>
          <p style={{ fontSize: 13, color: 'var(--fg-muted)', margin: 0 }}>Explore, analyze, and share code with the community.</p>
        </div>
        <button style={{ background: '#1565C0', color: '#fff', border: 'none', borderRadius: 6, padding: '9px 16px', fontSize: 13, fontWeight: 500, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6 }}>
          + New Notebook
        </button>
      </div>

      {/* Search + filters */}
      <div style={{ display: 'flex', gap: 10, marginBottom: 24 }}>
        <div style={{ position: 'relative', flex: 1, maxWidth: 360 }}>
          <svg viewBox="0 0 24 24" width={13} height={13} stroke="#94a3b8" fill="none" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" style={{ position: 'absolute', left: 9, top: '50%', transform: 'translateY(-50%)' }}>
            <circle cx={11} cy={11} r={8} />
            <line x1={21} y1={21} x2={16.65} y2={16.65} />
          </svg>
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search notebooks..."
            style={{ width: '100%', padding: '8px 12px 8px 30px', border: '1px solid var(--border)', borderRadius: 6, fontSize: 13, boxSizing: 'border-box', outline: 'none', background: 'var(--bg-card)', color: 'var(--fg)' }}
          />
        </div>
        <button style={{ padding: '8px 14px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--bg-card)', color: 'var(--fg)', fontSize: 13, cursor: 'pointer' }}>Your Work</button>
        <button style={{ padding: '8px 14px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--bg-card)', color: 'var(--fg)', fontSize: 13, cursor: 'pointer' }}>Filters</button>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {filtered.map(nb => (
          <div
            key={nb.id}
            onClick={() => setPage(`notebook-${nb.id}`)}
            style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 8, padding: '16px 20px', cursor: 'pointer', transition: 'box-shadow .15s' }}
            onMouseEnter={e => (e.currentTarget.style.boxShadow = '0 4px 6px -1px rgba(0,0,0,.07)')}
            onMouseLeave={e => (e.currentTarget.style.boxShadow = 'none')}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 16 }}>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                  <span style={{ fontWeight: 600, fontSize: 14, color: 'var(--fg)' }}>{nb.title}</span>
                  <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 10, fontWeight: 500, padding: '1px 7px', borderRadius: 4, background: 'var(--bg-muted)', color: 'var(--fg-muted)' }}>{nb.language}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11, color: 'var(--fg-subtle)' }}>
                  <div style={{ width: 18, height: 18, borderRadius: 9999, background: '#e3f2fd', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 9, fontWeight: 700, color: '#1565C0' }}>
                    {nb.author[0]}
                  </div>
                  <span>{nb.author}</span>
                  <span>·</span>
                  <span>Run {nb.lastRun}</span>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 14, fontSize: 12, color: 'var(--fg-subtle)', flexShrink: 0 }}>
                <span>♥ {nb.votes.toLocaleString()}</span>
                <span>💬 {nb.comments}</span>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 5, marginTop: 10, flexWrap: 'wrap' }}>
              {nb.tags.map(tag => (
                <span key={tag} style={{ fontSize: 10, border: '1px solid var(--border)', color: 'var(--fg-muted)', padding: '2px 8px', borderRadius: 9999, background: 'var(--bg)' }}>
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
