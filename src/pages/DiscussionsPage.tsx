import { useState } from 'react'
import { type Page } from '../App'
import { MOCK_DISCUSSIONS, CATEGORY_COLORS, AVATAR_COLORS } from '../data/mock'

interface DiscussionsPageProps {
  setPage: (p: Page) => void
}

const tabs = [
  { id: 'all', label: 'All' },
  { id: 'general', label: 'General' },
  { id: 'q&a', label: 'Q&A' },
  { id: 'data', label: 'Data' },
  { id: 'announcements', label: 'Announcements' },
]

export default function DiscussionsPage({ setPage: _setPage }: DiscussionsPageProps) {
  const [tab, setTab] = useState('all')
  const [search, setSearch] = useState('')

  const filtered = MOCK_DISCUSSIONS.filter(d =>
    (tab === 'all' || d.category.toLowerCase() === tab) &&
    (search === '' || d.title.toLowerCase().includes(search.toLowerCase()))
  )
  const sorted = [...filtered].sort((a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0))

  return (
    <div style={{ maxWidth: 900, margin: '0 auto', padding: '32px 24px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 24, flexWrap: 'wrap', gap: 12 }}>
        <div>
          <h1 style={{ fontSize: 26, fontWeight: 700, margin: '0 0 4px', color: 'var(--fg)' }}>Discussions</h1>
          <p style={{ fontSize: 13, color: 'var(--fg-muted)', margin: 0 }}>Ask questions, share insights, and discuss with the community.</p>
        </div>
        <button style={{ background: '#1565C0', color: '#fff', border: 'none', borderRadius: 6, padding: '9px 16px', fontSize: 13, fontWeight: 500, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6 }}>
          + New Topic
        </button>
      </div>

      {/* Tab bar + search */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20, flexWrap: 'wrap', gap: 10 }}>
        <div style={{ display: 'flex', gap: 4, background: 'var(--bg-muted)', borderRadius: 8, padding: 3 }}>
          {tabs.map(t => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              style={{
                padding: '6px 12px', border: 'none', borderRadius: 6, fontSize: 12, fontWeight: 500, cursor: 'pointer',
                background: tab === t.id ? 'var(--bg-card)' : 'transparent',
                color: tab === t.id ? 'var(--fg)' : 'var(--fg-muted)',
                boxShadow: tab === t.id ? '0 1px 3px rgba(0,0,0,.08)' : 'none',
                transition: 'all .15s',
              }}
            >
              {t.label}
            </button>
          ))}
        </div>
        <div style={{ position: 'relative' }}>
          <svg viewBox="0 0 24 24" width={13} height={13} stroke="#94a3b8" fill="none" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" style={{ position: 'absolute', left: 9, top: '50%', transform: 'translateY(-50%)' }}>
            <circle cx={11} cy={11} r={8} />
            <line x1={21} y1={21} x2={16.65} y2={16.65} />
          </svg>
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search discussions..."
            style={{ padding: '7px 12px 7px 30px', border: '1px solid var(--border)', borderRadius: 6, fontSize: 12, outline: 'none', width: 220, background: 'var(--bg-card)', color: 'var(--fg)' }}
          />
        </div>
      </div>

      {/* Discussion list */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        {sorted.map((d, idx) => {
          const cc = CATEGORY_COLORS[d.category] || { bg: '#f1f5f9', color: '#475569' }
          const avatarColor = AVATAR_COLORS[idx % AVATAR_COLORS.length]
          return (
            <div
              key={d.id}
              style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 8, padding: '14px 16px', cursor: 'pointer', transition: 'background .15s', display: 'flex', alignItems: 'center', gap: 14 }}
              onMouseEnter={e => (e.currentTarget.style.background = 'var(--bg-muted)')}
              onMouseLeave={e => (e.currentTarget.style.background = 'var(--bg-card)')}
            >
              {/* Avatar */}
              <div style={{ width: 36, height: 36, borderRadius: 9999, background: avatarColor, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: 11, fontWeight: 700, flexShrink: 0 }}>
                {d.avatar}
              </div>

              {/* Content */}
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 3, minWidth: 0 }}>
                  {d.pinned && (
                    <span style={{ fontSize: 10, background: '#dcfce7', color: '#166534', padding: '1px 6px', borderRadius: 4, fontWeight: 600, flexShrink: 0 }}>
                      Pinned
                    </span>
                  )}
                  <span style={{ fontWeight: 600, fontSize: 13, color: 'var(--fg)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', flex: 1, minWidth: 0 }}>
                    {d.title}
                  </span>
                  <span style={{ fontSize: 10, fontWeight: 500, padding: '1px 7px', borderRadius: 4, background: cc.bg, color: cc.color, flexShrink: 0 }}>
                    {d.category}
                  </span>
                </div>
                <div style={{ fontSize: 11, color: 'var(--fg-subtle)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  by <span style={{ fontWeight: 500, color: 'var(--fg-muted)' }}>{d.author}</span> · Last activity {d.lastActivity}
                </div>
              </div>

              {/* Stats */}
              <div style={{ display: 'flex', gap: 16, flexShrink: 0 }}>
                <div style={{ textAlign: 'center', minWidth: 44 }}>
                  <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--fg)' }}>{d.votes}</div>
                  <div style={{ fontSize: 10, color: 'var(--fg-subtle)' }}>Votes</div>
                </div>
                <div style={{ textAlign: 'center', minWidth: 44 }}>
                  <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--fg)' }}>{d.replies}</div>
                  <div style={{ fontSize: 10, color: 'var(--fg-subtle)' }}>Replies</div>
                </div>
              </div>
            </div>
          )
        })}
        {sorted.length === 0 && (
          <div style={{ textAlign: 'center', padding: '60px 0', color: 'var(--fg-subtle)', fontSize: 13 }}>
            No discussions found.
          </div>
        )}
      </div>
    </div>
  )
}
