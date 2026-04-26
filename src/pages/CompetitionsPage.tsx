import { useState } from 'react'
import { type Page } from '../App'
import { COMPETITIONS, TYPE_COLORS } from '../data/mock'

interface CompetitionsPageProps {
  setPage: (p: Page) => void
}

export default function CompetitionsPage({ setPage: _setPage }: CompetitionsPageProps) {
  const [filter, setFilter] = useState('All')

  return (
    <div style={{ maxWidth: 1000, margin: '0 auto', padding: '32px 24px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 24, flexWrap: 'wrap', gap: 12 }}>
        <div>
          <h1 style={{ fontSize: 26, fontWeight: 700, margin: '0 0 4px', color: 'var(--fg)' }}>Competitions</h1>
          <p style={{ fontSize: 13, color: 'var(--fg-muted)', margin: 0 }}>Grow your data science skills by competing in our exciting competitions.</p>
        </div>
        <button style={{ background: '#1565C0', color: '#fff', border: 'none', borderRadius: 6, padding: '9px 16px', fontSize: 13, fontWeight: 500, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6 }}>
          <svg viewBox="0 0 24 24" width={14} height={14} stroke="#fff" fill="none" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 9H4.5a2.5 2.5 0 010-5H6" />
            <path d="M18 9h1.5a2.5 2.5 0 000-5H18" />
            <path d="M4 22h16" />
            <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
            <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
            <path d="M18 2H6v7a6 6 0 0012 0V2z" />
          </svg>
          Host a Competition
        </button>
      </div>

      {/* Filters */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 24 }}>
        {['All', 'Active', 'Completed'].map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            style={{
              padding: '7px 14px', border: '1px solid var(--border)', borderRadius: 6,
              background: filter === f ? '#e3f2fd' : 'var(--bg-card)',
              color: filter === f ? '#1565C0' : 'var(--fg-muted)',
              fontSize: 13, fontWeight: filter === f ? 600 : 400, cursor: 'pointer',
            }}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Competition list */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        {COMPETITIONS.map(comp => {
          const tc = TYPE_COLORS[comp.type] || TYPE_COLORS.Community
          return (
            <div
              key={comp.id}
              style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 8, overflow: 'hidden', display: 'flex', cursor: 'pointer', transition: 'box-shadow .2s' }}
              onMouseEnter={e => (e.currentTarget.style.boxShadow = '0 10px 15px -3px rgba(0,0,0,.08)')}
              onMouseLeave={e => (e.currentTarget.style.boxShadow = 'none')}
            >
              <div style={{ width: 140, flexShrink: 0, background: comp.gradient, minHeight: 100 }} />
              <div style={{ flex: 1, padding: '18px 20px' }}>
                <span style={{ fontSize: 11, fontWeight: 600, padding: '2px 8px', borderRadius: 9999, background: tc.bg, color: tc.color, display: 'inline-block', marginBottom: 6 }}>{comp.type}</span>
                <div style={{ fontSize: 16, fontWeight: 700, color: 'var(--fg)', marginBottom: 4 }}>{comp.title}</div>
                <div style={{ fontSize: 13, color: 'var(--fg-muted)', marginBottom: 12 }}>{comp.description}</div>
                <div style={{ display: 'flex', gap: 20, fontSize: 12, color: 'var(--fg-subtle)' }}>
                  <span style={{ color: '#2E7D32', fontWeight: 600 }}>{comp.prize}</span>
                  <span>{comp.teams.toLocaleString()} Teams</span>
                  <span>⏱ {comp.deadline}</span>
                </div>
              </div>
              <div style={{ padding: 18, display: 'flex', alignItems: 'center', borderLeft: '1px solid var(--border)', background: 'var(--bg)' }}>
                <button style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 6, padding: '8px 16px', fontSize: 13, fontWeight: 500, cursor: 'pointer', color: 'var(--fg)', display: 'flex', alignItems: 'center', gap: 4 }}>
                  Join →
                </button>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
