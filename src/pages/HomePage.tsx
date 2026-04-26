import { useState } from 'react'
import { type Page } from '../App'
import DatasetCard from '../components/DatasetCard'
import { MOCK_DATASETS } from '../data/mock'

interface HomePageProps {
  setPage: (p: Page) => void
}

export default function HomePage({ setPage }: HomePageProps) {
  const [query, setQuery] = useState('')

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (query.trim()) setPage('search')
  }

  const stats = [
    { label: 'Datasets Available', value: '50,000+', color: '#1565C0', bg: '#e3f2fd',
      icon: (
        <svg viewBox="0 0 24 24" width={22} height={22} stroke="#1565C0" fill="none" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
          <circle cx={12} cy={12} r={10} />
          <line x1={2} y1={12} x2={22} y2={12} />
          <path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z" />
        </svg>
      )
    },
    { label: 'Updates & Refreshes', value: 'Daily', color: '#2E7D32', bg: '#c8e6c9',
      icon: (
        <svg viewBox="0 0 24 24" width={22} height={22} stroke="#2E7D32" fill="none" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
          <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
          <polyline points="17 6 23 6 23 12" />
        </svg>
      )
    },
    { label: 'Trusted Sources', value: 'Verified', color: '#7B1FA2', bg: '#f3e5f5',
      icon: (
        <svg viewBox="0 0 24 24" width={22} height={22} stroke="#7B1FA2" fill="none" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        </svg>
      )
    },
  ]

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      {/* Hero */}
      <section style={{ position: 'relative', background: '#0f172a', color: '#fff', padding: '80px 24px', overflow: 'hidden', minHeight: 320, display: 'flex', alignItems: 'center' }}>
        <img
          src="/hero-bg.png"
          alt=""
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.4 }}
        />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(15,23,42,.6), rgba(15,23,42,.9))' }} />
        <div style={{ position: 'relative', zIndex: 1, maxWidth: 640, margin: '0 auto', textAlign: 'center', width: '100%' }}>
          <h1 style={{ fontSize: 'clamp(28px,5vw,52px)', fontWeight: 800, letterSpacing: '-0.025em', margin: '0 0 14px', lineHeight: 1.1 }}>
            Discover the World's Data
          </h1>
          <p style={{ fontSize: 16, color: 'rgba(255,255,255,.75)', margin: '0 0 28px', lineHeight: 1.6 }}>
            The comprehensive platform for finding, sharing, and collaborating on datasets from global sources.
          </p>
          <form
            onSubmit={handleSearch}
            style={{ display: 'flex', alignItems: 'center', background: 'rgba(255,255,255,.1)', border: '1px solid rgba(255,255,255,.2)', borderRadius: 9999, padding: '6px 6px 6px 44px', position: 'relative', backdropFilter: 'blur(4px)' }}
          >
            <svg viewBox="0 0 24 24" width={16} height={16} stroke="rgba(255,255,255,.5)" fill="none" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" style={{ position: 'absolute', left: 16 }}>
              <circle cx={11} cy={11} r={8} />
              <line x1={21} y1={21} x2={16.65} y2={16.65} />
            </svg>
            <input
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Search for datasets, topics, or publishers..."
              style={{ flex: 1, background: 'none', border: 'none', outline: 'none', color: '#fff', fontSize: 14 }}
            />
            <button
              type="submit"
              style={{ background: '#1565C0', color: '#fff', border: 'none', borderRadius: 9999, padding: '8px 20px', fontSize: 13, fontWeight: 500, cursor: 'pointer', whiteSpace: 'nowrap' }}
            >
              Search
            </button>
          </form>
          <div style={{ marginTop: 12, fontSize: 12, color: 'rgba(255,255,255,.5)', display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap' }}>
            <span>Popular:</span>
            {['Climate', 'Finance', 'Healthcare'].map(t => (
              <button
                key={t}
                onClick={() => setPage('search')}
                style={{ background: 'none', border: 'none', color: 'rgba(255,255,255,.65)', cursor: 'pointer', textDecoration: 'underline', textDecorationStyle: 'dotted', fontSize: 12 }}
              >
                {t}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Stats bar */}
      <section style={{ background: 'var(--bg-card)', borderBottom: '1px solid var(--border)', padding: '32px 24px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 24, maxWidth: 800, margin: '0 auto', textAlign: 'center' }}>
          {stats.map(s => (
            <div key={s.label} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
              <div style={{ background: s.bg, borderRadius: 9999, padding: 10, display: 'flex' }}>
                {s.icon}
              </div>
              <div style={{ fontSize: 22, fontWeight: 700, color: 'var(--fg)' }}>{s.value}</div>
              <div style={{ fontSize: 13, color: 'var(--fg-muted)' }}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Trending datasets */}
      <section style={{ background: 'var(--bg-muted)', flex: 1, padding: '48px 24px' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 24 }}>
            <div>
              <h2 style={{ fontSize: 22, fontWeight: 700, margin: '0 0 4px', color: 'var(--fg)' }}>Trending Datasets</h2>
              <p style={{ fontSize: 13, color: 'var(--fg-muted)', margin: 0 }}>Curated high-quality datasets gaining popularity this week.</p>
            </div>
            <button
              onClick={() => setPage('search')}
              style={{ display: 'flex', alignItems: 'center', gap: 6, background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 6, padding: '7px 14px', fontSize: 13, fontWeight: 500, cursor: 'pointer', color: 'var(--fg)' }}
            >
              View All →
            </button>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(300px,1fr))', gap: 20 }}>
            {MOCK_DATASETS.slice(0, 3).map(ds => (
              <DatasetCard
                key={ds.id}
                dataset={ds}
                onClick={() => setPage(`dataset-${ds.id}`)}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
