import { useState } from 'react'
import { type Page } from '../App'

interface ApiDocsPageProps {
  setPage: (p: Page) => void
}

interface EndpointProps {
  method: string
  path: string
  desc: string
  response?: string
  params?: { name: string; type: string; desc: string }[]
}

const METHOD_COLORS: Record<string, string> = {
  GET: '#3b82f6',
  POST: '#22c55e',
  DELETE: '#ef4444',
  PUT: '#f59e0b',
}

function CodeBlock({ code, title, id, copied, onCopy }: { code: string; title: string; id: string; copied: string | null; onCopy: (id: string, code: string) => void }) {
  return (
    <div style={{ borderRadius: 8, border: '1px solid #1e293b', background: '#0f172a', overflow: 'hidden', marginTop: 12 }}>
      <div style={{ background: '#1e293b', padding: '8px 14px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #334155' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 7, fontSize: 11, color: '#94a3b8' }}>
          <svg viewBox="0 0 24 24" width={12} height={12} stroke="#94a3b8" fill="none" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
            <polyline points="4 17 10 11 4 5" />
            <line x1={12} y1={19} x2={20} y2={19} />
          </svg>
          {title}
        </div>
        <button
          onClick={() => onCopy(id, code)}
          style={{ background: 'none', border: 'none', cursor: 'pointer', color: copied === id ? '#4ade80' : '#64748b', display: 'flex', alignItems: 'center', gap: 4, fontSize: 11 }}
        >
          {copied === id ? (
            <>
              <svg viewBox="0 0 24 24" width={12} height={12} stroke="#4ade80" fill="none" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12" />
              </svg>
              Copied!
            </>
          ) : (
            <>
              <svg viewBox="0 0 24 24" width={12} height={12} stroke="#64748b" fill="none" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                <rect x={9} y={9} width={13} height={13} rx={2} ry={2} />
                <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" />
              </svg>
              Copy
            </>
          )}
        </button>
      </div>
      <div style={{ padding: '14px 16px', overflowX: 'auto' }}>
        <pre style={{ margin: 0, fontSize: 12, fontFamily: "'JetBrains Mono',monospace", color: '#e2e8f0', lineHeight: 1.7 }}>
          <code>{code}</code>
        </pre>
      </div>
    </div>
  )
}

function Endpoint({ method, path, desc, response, params, copied, onCopy }: EndpointProps & { copied: string | null; onCopy: (id: string, code: string) => void }) {
  return (
    <div style={{ border: '1px solid var(--border)', borderRadius: 8, overflow: 'hidden', marginBottom: 20 }}>
      <div style={{ background: 'var(--bg-muted)', padding: '14px 16px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
        <span style={{ background: METHOD_COLORS[method] || '#64748b', color: '#fff', fontSize: 11, fontWeight: 700, padding: '2px 8px', borderRadius: 4, fontFamily: "'JetBrains Mono',monospace" }}>{method}</span>
        <code style={{ fontSize: 13, fontFamily: "'JetBrains Mono',monospace", fontWeight: 500, color: 'var(--fg)' }}>{path}</code>
        <span style={{ fontSize: 12, color: 'var(--fg-subtle)', marginLeft: 'auto' }}>{desc}</span>
      </div>
      <div style={{ padding: '14px 16px', background: 'var(--bg-card)' }}>
        {params && (
          <div style={{ marginBottom: 12 }}>
            <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--fg-subtle)', textTransform: 'uppercase', letterSpacing: '.05em', marginBottom: 8 }}>Parameters</div>
            <table style={{ width: '100%', fontSize: 12, borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ background: 'var(--bg-muted)' }}>
                  {['Name', 'Type', 'Description'].map(h => (
                    <th key={h} style={{ padding: '6px 10px', textAlign: 'left', color: 'var(--fg-muted)', fontWeight: 600, borderBottom: '1px solid var(--border)' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {params.map((p, i) => (
                  <tr key={i} style={{ borderBottom: '1px solid var(--border)' }}>
                    <td style={{ padding: '6px 10px', fontFamily: "'JetBrains Mono',monospace", color: 'var(--fg)' }}>{p.name}</td>
                    <td style={{ padding: '6px 10px', fontFamily: "'JetBrains Mono',monospace", color: '#7B1FA2' }}>{p.type}</td>
                    <td style={{ padding: '6px 10px', color: 'var(--fg-muted)' }}>{p.desc}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        {response && <CodeBlock code={response} title="Response" id={path} copied={copied} onCopy={onCopy} />}
      </div>
    </div>
  )
}

const navItems = [
  { id: 'introduction', label: 'Introduction', group: 'Getting Started' },
  { id: 'authentication', label: 'Authentication', group: 'Getting Started' },
  { id: 'rate-limits', label: 'Rate Limits', group: 'Getting Started' },
  { id: 'errors', label: 'Errors', group: 'Getting Started' },
  { id: 'datasets', label: 'Datasets', group: 'Resources' },
  { id: 'users', label: 'Users', group: 'Resources' },
  { id: 'downloads', label: 'Downloads', group: 'Resources' },
]
const groups = [...new Set(navItems.map(n => n.group))]

export default function ApiDocsPage({ setPage: _setPage }: ApiDocsPageProps) {
  const [activeSection, setActiveSection] = useState('introduction')
  const [copied, setCopied] = useState<string | null>(null)

  const copy = (id: string, text: string) => {
    try { navigator.clipboard.writeText(text) } catch {}
    setCopied(id)
    setTimeout(() => setCopied(null), 2000)
  }

  return (
    <div style={{ maxWidth: 1080, margin: '0 auto', padding: '32px 24px', display: 'grid', gridTemplateColumns: '200px 1fr', gap: 40 }}>
      {/* Sidebar nav */}
      <aside style={{ position: 'sticky', top: 80, alignSelf: 'flex-start' }}>
        {groups.map(g => (
          <div key={g} style={{ marginBottom: 20 }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--fg-subtle)', textTransform: 'uppercase', letterSpacing: '.06em', marginBottom: 6, padding: '0 10px' }}>{g}</div>
            {navItems.filter(n => n.group === g).map(n => (
              <button
                key={n.id}
                onClick={() => setActiveSection(n.id)}
                style={{
                  display: 'block', width: '100%', textAlign: 'left', padding: '7px 10px', borderRadius: 6, border: 'none', marginBottom: 2,
                  background: activeSection === n.id ? '#e3f2fd' : 'transparent',
                  color: activeSection === n.id ? '#1565C0' : 'var(--fg-muted)',
                  fontSize: 13, fontWeight: activeSection === n.id ? 600 : 400, cursor: 'pointer',
                }}
              >
                {n.label}
              </button>
            ))}
          </div>
        ))}
      </aside>

      {/* Main content */}
      <div>
        <h1 style={{ fontSize: 32, fontWeight: 800, margin: '0 0 10px', letterSpacing: '-0.02em', color: 'var(--fg)' }}>API Documentation</h1>
        <p style={{ fontSize: 15, color: 'var(--fg-muted)', margin: '0 0 36px', lineHeight: 1.6 }}>
          Integrate DataNexus datasets directly into your applications with our REST API.
        </p>

        {/* Introduction */}
        <section style={{ marginBottom: 40 }}>
          <h2 style={{ fontSize: 20, fontWeight: 700, margin: '0 0 12px', color: 'var(--fg)' }}>Introduction</h2>
          <p style={{ fontSize: 14, color: 'var(--fg-muted)', lineHeight: 1.7, margin: '0 0 14px' }}>
            The DataNexus API is organized around REST. Our API has predictable resource-oriented URLs, returns JSON-encoded responses, and uses standard HTTP response codes, authentication, and verbs.
          </p>
          <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 8, padding: '14px 16px' }}>
            <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--fg-subtle)', marginBottom: 6 }}>Base URL</div>
            <code style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 13, color: 'var(--fg)', background: 'var(--bg-muted)', padding: '4px 8px', borderRadius: 4 }}>
              https://api.datanexus.com/v1
            </code>
          </div>
        </section>

        {/* Auth */}
        <section style={{ marginBottom: 40 }}>
          <h2 style={{ fontSize: 20, fontWeight: 700, margin: '0 0 12px', color: 'var(--fg)' }}>Authentication</h2>
          <p style={{ fontSize: 14, color: 'var(--fg-muted)', lineHeight: 1.7, margin: '0 0 10px' }}>
            Authenticate your API requests using your API key. You can manage your API keys in your account settings.
          </p>
          <CodeBlock
            code={'curl https://api.datanexus.com/v1/datasets \\\n  -H "Authorization: Bearer YOUR_API_KEY"'}
            title="Authorization Header"
            id="auth"
            copied={copied}
            onCopy={copy}
          />
        </section>

        {/* Endpoints */}
        <section style={{ marginBottom: 40 }}>
          <h2 style={{ fontSize: 20, fontWeight: 700, margin: '0 0 16px', color: 'var(--fg)' }}>Endpoints</h2>
          <Endpoint method="GET" path="/datasets" desc="List all datasets"
            params={[
              { name: 'limit', type: 'integer', desc: 'Number of results (max 100, default 20)' },
              { name: 'offset', type: 'integer', desc: 'Pagination offset' },
              { name: 'format', type: 'string', desc: 'Filter by format: csv, json, parquet' },
            ]}
            response={`{\n  "data": [\n    {\n      "id": "1",\n      "title": "Global Climate Change Data",\n      "format": "CSV",\n      "size": "4.2 GB",\n      "url": "https://api.datanexus.com/v1/datasets/1"\n    }\n  ],\n  "total": 50432,\n  "has_more": true\n}`}
            copied={copied} onCopy={copy}
          />
          <Endpoint method="GET" path="/datasets/:id" desc="Retrieve a dataset"
            params={[{ name: 'id', type: 'string', desc: 'Dataset ID' }]}
            response={`{\n  "id": "1",\n  "title": "Global Climate Change Data",\n  "author": "NASA Earth Data",\n  "format": "CSV",\n  "size": "4.2 GB",\n  "license": "CC BY 4.0",\n  "downloads": 24831,\n  "views": 89204\n}`}
            copied={copied} onCopy={copy}
          />
          <Endpoint method="POST" path="/datasets/:id/download" desc="Record a download"
            params={[{ name: 'id', type: 'string', desc: 'Dataset ID' }]}
            response={`{\n  "download_url": "https://cdn.datanexus.com/datasets/1/data.zip",\n  "expires_at": "2025-01-12T14:00:00Z"\n}`}
            copied={copied} onCopy={copy}
          />
          <Endpoint method="GET" path="/users/me" desc="Get current user"
            response={`{\n  "id": "u_8xkq2",\n  "username": "will_cukierski",\n  "email": "will@datanexus.com",\n  "tier": "Pro",\n  "api_calls_remaining": 9824\n}`}
            copied={copied} onCopy={copy}
          />
        </section>

        {/* Rate limits */}
        <section style={{ marginBottom: 40 }}>
          <h2 style={{ fontSize: 20, fontWeight: 700, margin: '0 0 12px', color: 'var(--fg)' }}>Rate Limits</h2>
          <div style={{ border: '1px solid var(--border)', borderRadius: 8, overflow: 'hidden' }}>
            <table style={{ width: '100%', fontSize: 13, borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ background: 'var(--bg-muted)', borderBottom: '1px solid var(--border)' }}>
                  {['Plan', 'Requests / min', 'Requests / day'].map(h => (
                    <th key={h} style={{ padding: '10px 14px', textAlign: 'left', fontWeight: 600, color: 'var(--fg-muted)', fontSize: 12 }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[['Free', '10', '1,000'], ['Pro', '60', '10,000'], ['Enterprise', '600', 'Unlimited']].map(([plan, rpm, rpd], i) => (
                  <tr key={plan} style={{ borderBottom: i < 2 ? '1px solid var(--border)' : 'none' }}>
                    <td style={{ padding: '10px 14px', fontWeight: 500, color: 'var(--fg)' }}>{plan}</td>
                    <td style={{ padding: '10px 14px', color: 'var(--fg-muted)' }}>{rpm}</td>
                    <td style={{ padding: '10px 14px', color: 'var(--fg-muted)' }}>{rpd}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  )
}
