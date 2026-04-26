import { useState } from 'react'
import { type Page } from '../App'

interface NavbarProps {
  page: Page
  setPage: (p: Page) => void
}

const DatabaseIcon = () => (
  <svg viewBox="0 0 24 24" width={17} height={17} stroke="#fff" fill="none" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    <ellipse cx={12} cy={5} rx={9} ry={3} />
    <path d="M3 5v14c0 1.66 4.03 3 9 3s9-1.34 9-3V5" />
    <path d="M3 12c0 1.66 4.03 3 9 3s9-1.34 9-3" />
  </svg>
)

const SearchIcon = () => (
  <svg viewBox="0 0 24 24" width={13} height={13} stroke="#94a3b8" fill="none" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    <circle cx={11} cy={11} r={8} />
    <line x1={21} y1={21} x2={16.65} y2={16.65} />
  </svg>
)

const BellIcon = () => (
  <svg viewBox="0 0 24 24" width={18} height={18} stroke="#64748b" fill="none" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9" />
    <path d="M13.73 21a2 2 0 01-3.46 0" />
  </svg>
)

const navItems: { id: Page; label: string }[] = [
  { id: 'competitions', label: 'Competitions' },
  { id: 'search',       label: 'Datasets' },
  { id: 'models',       label: 'Models' },
  { id: 'notebooks',    label: 'Code' },
  { id: 'discussions',  label: 'Discuss' },
  { id: 'crawler',      label: 'Crawler' },
  { id: 'api-docs',     label: 'API' },
]

export default function Navbar({ page, setPage }: NavbarProps) {
  const [searchVal, setSearchVal] = useState('')

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchVal.trim()) setPage('search')
  }

  const activePage = page.startsWith('dataset-') ? 'search'
    : page.startsWith('notebook-') ? 'notebooks'
    : page

  return (
    <nav style={{
      position: 'sticky', top: 0, zIndex: 50,
      background: 'rgba(250,250,250,0.96)',
      borderBottom: '1px solid var(--border)',
      backdropFilter: 'blur(8px)',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', height: 56, padding: '0 20px', gap: 4, maxWidth: 1200, margin: '0 auto' }}>
        {/* Logo */}
        <button
          onClick={() => setPage('home')}
          style={{ display: 'flex', alignItems: 'center', gap: 6, marginRight: 14, background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
        >
          <div style={{ background: '#1565C0', borderRadius: 7, padding: 5, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <DatabaseIcon />
          </div>
          <span style={{ fontWeight: 700, fontSize: 16, color: 'var(--fg)', letterSpacing: '-0.01em' }}>DataNexus</span>
        </button>

        {/* Search (hidden on home) */}
        {page !== 'home' && (
          <form onSubmit={handleSearch} style={{ position: 'relative', flex: '0 0 auto', width: 200, marginRight: 8 }}>
            <span style={{ position: 'absolute', left: 9, top: '50%', transform: 'translateY(-50%)', display: 'flex' }}>
              <SearchIcon />
            </span>
            <input
              value={searchVal}
              onChange={e => setSearchVal(e.target.value)}
              placeholder="Search..."
              style={{
                width: '100%', padding: '6px 10px 6px 28px',
                border: '1px solid var(--border)', borderRadius: 6,
                fontSize: 12, background: 'rgba(241,245,249,.5)',
                boxSizing: 'border-box', outline: 'none',
                color: 'var(--fg)',
              }}
            />
          </form>
        )}

        {/* Nav items */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 2, overflowX: 'auto' }}>
          {navItems.map(item => (
            <button
              key={item.id}
              onClick={() => setPage(item.id)}
              style={{
                display: 'flex', alignItems: 'center', gap: 5,
                padding: '6px 10px', borderRadius: 6,
                fontSize: 13, border: 'none', cursor: 'pointer',
                fontWeight: 500, whiteSpace: 'nowrap',
                background: activePage === item.id ? 'rgba(255,143,0,.1)' : 'transparent',
                color: activePage === item.id ? 'var(--fg)' : '#475569',
                transition: 'background .15s',
              }}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Right side */}
        <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{ width: 1, height: 20, background: 'var(--border)' }} />
          <button style={{ position: 'relative', background: 'none', border: 'none', padding: 6, cursor: 'pointer', borderRadius: 6 }}>
            <BellIcon />
            <div style={{ position: 'absolute', top: 6, right: 6, width: 7, height: 7, background: '#FF8F00', borderRadius: '50%' }} />
          </button>
          <button
            onClick={() => setPage('login')}
            style={{ background: '#1565C0', color: '#fff', border: 'none', padding: '6px 14px', borderRadius: 6, fontSize: 13, fontWeight: 500, cursor: 'pointer' }}
          >
            Sign In
          </button>
        </div>
      </div>
    </nav>
  )
}
