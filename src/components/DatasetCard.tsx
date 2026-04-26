import { useState } from 'react'
import { type Dataset, FORMAT_COLORS } from '../data/mock'

interface DatasetCardProps {
  dataset: Dataset
  onClick: () => void
}

export default function DatasetCard({ dataset, onClick }: DatasetCardProps) {
  const [hovered, setHovered] = useState(false)
  const fmt = FORMAT_COLORS[dataset.format] || { bg: '#f1f5f9', color: '#475569' }

  return (
    <div
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: 'var(--bg-card)',
        border: '1px solid var(--border)',
        borderLeft: hovered ? '4px solid #1565C0' : '4px solid transparent',
        borderRadius: 8,
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        cursor: 'pointer',
        transition: 'all .2s',
        transform: hovered ? 'translateY(-4px)' : 'none',
        boxShadow: hovered ? '0 10px 15px -3px rgba(0,0,0,.08)' : 'none',
      }}
    >
      {/* Header */}
      <div style={{ padding: '14px 14px 8px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, fontWeight: 500, padding: '2px 8px', borderRadius: 4, background: fmt.bg, color: fmt.color }}>
            {dataset.format}
          </span>
          <span style={{ fontSize: 10, color: 'var(--fg-subtle)' }}>
            {new Date(dataset.updatedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
          </span>
        </div>
        <div style={{ fontWeight: 600, fontSize: 14, lineHeight: 1.35, margin: '8px 0 3px', color: 'var(--fg)' }}>
          {dataset.title}
        </div>
        <div style={{ fontSize: 11, color: 'var(--fg-muted)' }}>
          by <span style={{ color: 'var(--fg)', fontWeight: 500 }}>{dataset.author}</span>
        </div>
      </div>

      {/* Body */}
      <div style={{ padding: '4px 14px 10px', flex: 1 }}>
        <div style={{
          fontSize: 12, color: 'var(--fg-muted)', lineHeight: 1.5,
          display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden',
        }}>
          {dataset.description}
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4, marginTop: 8 }}>
          {dataset.tags.slice(0, 3).map(tag => (
            <span key={tag} style={{ fontSize: 10, background: 'var(--bg-muted)', color: 'var(--fg-muted)', padding: '2px 8px', borderRadius: 9999 }}>
              #{tag}
            </span>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div style={{
        padding: '8px 14px', background: 'rgba(241,245,249,.5)',
        borderTop: '1px solid var(--border)',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        fontSize: 11, color: 'var(--fg-subtle)',
      }}>
        <div style={{ display: 'flex', gap: 12 }}>
          <span>↓ {dataset.downloads.toLocaleString()}</span>
          <span>👁 {dataset.views.toLocaleString()}</span>
        </div>
        <span style={{ fontFamily: "'JetBrains Mono', monospace", fontWeight: 500, fontSize: 11 }}>
          {dataset.size}
        </span>
      </div>
    </div>
  )
}
