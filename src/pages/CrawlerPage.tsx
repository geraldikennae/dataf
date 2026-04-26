import { useState, useRef, useEffect } from 'react'
import { type Page } from '../App'

interface CrawlerPageProps {
  setPage: (p: Page) => void
}

const STEPS = [
  { p: 10, msg: 'Robots.txt allowed. Establishing connection...' },
  { p: 25, msg: 'Connection successful. Status: 200 OK' },
  { p: 35, msg: 'Parsing HTML structure...' },
  { p: 48, msg: 'Found 15 linked pages. Adding to queue.' },
  { p: 58, msg: 'Analyzing page content for data tables...' },
  { p: 68, msg: 'Detected structured data (JSON-LD).' },
  { p: 78, msg: 'Extracting tabular data from #energy-stats-table...' },
  { p: 88, msg: 'Validating schema compatibility...' },
  { p: 94, msg: 'Formatting dataset metadata...' },
  { p: 100, msg: 'Crawl complete. 1 dataset extracted successfully.' },
]

function Toggle({ checked, onChange }: { checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <div
      onClick={() => onChange(!checked)}
      style={{ width: 36, height: 20, borderRadius: 10, background: checked ? '#1565C0' : '#e2e8f0', position: 'relative', cursor: 'pointer', transition: 'background .2s', flexShrink: 0 }}
    >
      <div style={{ position: 'absolute', top: 2, left: checked ? 18 : 2, width: 16, height: 16, borderRadius: 8, background: '#fff', boxShadow: '0 1px 3px rgba(0,0,0,.2)', transition: 'left .2s' }} />
    </div>
  )
}

export default function CrawlerPage({ setPage: _setPage }: CrawlerPageProps) {
  const [url, setUrl] = useState('')
  const [crawling, setCrawling] = useState(false)
  const [progress, setProgress] = useState(0)
  const [logs, setLogs] = useState<string[]>([])
  const [result, setResult] = useState(false)
  const [depth, setDepth] = useState(2)
  const [followLinks, setFollowLinks] = useState(true)
  const [execJs, setExecJs] = useState(false)
  const [respectRobots, setRespectRobots] = useState(true)
  const logsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (logsRef.current) logsRef.current.scrollTop = logsRef.current.scrollHeight
  }, [logs])

  const ts = () => new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' })

  const startCrawl = () => {
    if (!url.trim()) return
    setCrawling(true); setResult(false); setProgress(0)
    setLogs([`[${ts()}] Initializing crawler for target: ${url}`, `[${ts()}] Checking robots.txt policy...`])
    let i = 0
    const iv = setInterval(() => {
      if (i >= STEPS.length) { clearInterval(iv); setCrawling(false); setResult(true); return }
      const s = STEPS[i]
      setProgress(s.p)
      setLogs(prev => [...prev, `[${ts()}] ${s.msg}`])
      i++
    }, 820)
  }

  return (
    <div style={{ maxWidth: 1080, margin: '0 auto', padding: '32px 24px' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 8 }}>
        <div style={{ background: '#e3f2fd', borderRadius: 10, padding: 10, display: 'flex' }}>
          <svg viewBox="0 0 24 24" width={22} height={22} stroke="#1565C0" fill="none" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
            <circle cx={12} cy={12} r={10} />
            <line x1={2} y1={12} x2={22} y2={12} />
            <path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z" />
          </svg>
        </div>
        <h1 style={{ fontSize: 26, fontWeight: 700, margin: 0, minWidth: 0, flex: 1, color: 'var(--fg)' }}>Web Crawler & Data Extractor</h1>
      </div>
      <p style={{ fontSize: 14, color: 'var(--fg-muted)', marginBottom: 28, maxWidth: 560 }}>
        Point the crawler at any website to automatically detect, extract, and structure tabular data into usable datasets.
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: 24 }}>
        {/* Left column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {/* Config card */}
          <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 10, padding: 22 }}>
            <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 3, color: 'var(--fg)' }}>Target Configuration</div>
            <div style={{ fontSize: 12, color: 'var(--fg-subtle)', marginBottom: 18 }}>Configure the crawler scope and target parameters.</div>

            {/* URL row */}
            <div style={{ marginBottom: 20 }}>
              <label style={{ display: 'block', fontSize: 12, fontWeight: 500, marginBottom: 6, color: 'var(--fg)' }}>Target URL</label>
              <div style={{ display: 'flex', gap: 8 }}>
                <input
                  value={url}
                  onChange={e => setUrl(e.target.value)}
                  disabled={crawling}
                  placeholder="https://example.com/data-page"
                  style={{ flex: 1, padding: '9px 12px', border: '1px solid var(--border)', borderRadius: 6, fontSize: 13, outline: 'none', opacity: crawling ? .6 : 1, background: 'var(--bg-card)', color: 'var(--fg)' }}
                />
                <button
                  onClick={startCrawl}
                  disabled={crawling || !url.trim()}
                  style={{ background: crawling ? '#64748b' : '#1565C0', color: '#fff', border: 'none', borderRadius: 6, padding: '9px 20px', fontSize: 13, fontWeight: 500, cursor: crawling || !url.trim() ? 'not-allowed' : 'pointer', display: 'flex', alignItems: 'center', gap: 6, whiteSpace: 'nowrap', opacity: !url.trim() && !crawling ? .5 : 1 }}
                >
                  {crawling ? (
                    <>
                      <svg viewBox="0 0 24 24" width={13} height={13} stroke="#fff" fill="none" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" style={{ animation: 'spin 1s linear infinite' }}>
                        <rect x={6} y={4} width={4} height={16} />
                        <rect x={14} y={4} width={4} height={16} />
                      </svg>
                      Stop
                    </>
                  ) : (
                    <>
                      <svg viewBox="0 0 24 24" width={13} height={13} stroke="#fff" fill="none" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                        <polygon points="5 3 19 12 5 21 5 3" />
                      </svg>
                      Start
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Sliders */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 20 }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                  <label style={{ fontSize: 12, fontWeight: 500, color: 'var(--fg)' }}>Crawl Depth</label>
                  <span style={{ fontSize: 12, color: 'var(--fg-subtle)' }}>{depth} Levels</span>
                </div>
                <input type="range" min={1} max={5} value={depth} onChange={e => setDepth(+e.target.value)} disabled={crawling} style={{ width: '100%', accentColor: '#1565C0' }} />
              </div>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                  <label style={{ fontSize: 12, fontWeight: 500, color: 'var(--fg)' }}>Request Rate</label>
                  <span style={{ fontSize: 12, color: 'var(--fg-subtle)' }}>Moderate</span>
                </div>
                <input type="range" min={10} max={100} defaultValue={50} disabled={crawling} style={{ width: '100%', accentColor: '#1565C0' }} />
              </div>
            </div>

            {/* Toggles */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 20 }}>
              {[
                { label: 'Follow internal links', val: followLinks, set: setFollowLinks },
                { label: 'Execute JavaScript', val: execJs, set: setExecJs },
                { label: 'Respect robots.txt', val: respectRobots, set: setRespectRobots },
              ].map(({ label, val, set }) => (
                <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <Toggle checked={val} onChange={set} />
                  <span style={{ fontSize: 13, color: 'var(--fg-muted)' }}>{label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Terminal */}
          <div style={{ background: '#0f172a', border: '1px solid #1e293b', borderRadius: 10, overflow: 'hidden' }}>
            <div style={{ background: '#1e293b', padding: '10px 16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid #334155' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12, color: '#94a3b8' }}>
                <svg viewBox="0 0 24 24" width={13} height={13} stroke="#94a3b8" fill="none" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="4 17 10 11 4 5" />
                  <line x1={12} y1={19} x2={20} y2={19} />
                </svg>
                Crawler Output
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 11, color: '#64748b' }}>
                {crawling && <span style={{ color: '#4ade80' }}>● Live</span>}
                <span>v2.4.1</span>
              </div>
            </div>
            <div ref={logsRef} style={{ height: 220, overflowY: 'auto', padding: '14px 16px' }}>
              {logs.length === 0 ? (
                <div style={{ fontSize: 12, color: '#475569', fontFamily: "'JetBrains Mono',monospace", fontStyle: 'italic' }}>Ready to start...</div>
              ) : logs.map((l, i) => (
                <div key={i} style={{ fontSize: 12, color: '#94a3b8', fontFamily: "'JetBrains Mono',monospace", lineHeight: 1.7 }}>
                  <span style={{ color: '#334155', marginRight: 8 }}>{'>'}</span>
                  {l}
                </div>
              ))}
            </div>
            {crawling && (
              <div style={{ padding: '10px 16px', borderTop: '1px solid #1e293b' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: '#64748b', marginBottom: 6 }}>
                  <span>Progress</span>
                  <span>{progress}%</span>
                </div>
                <div style={{ height: 4, background: '#1e293b', borderRadius: 2, overflow: 'hidden' }}>
                  <div style={{ height: '100%', width: `${progress}%`, background: '#4ade80', borderRadius: 2, transition: 'width .4s' }} />
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right: results */}
        <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 10, padding: 20, display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={{ fontWeight: 600, fontSize: 13, display: 'flex', alignItems: 'center', gap: 8, color: 'var(--fg)' }}>
            <svg viewBox="0 0 24 24" width={15} height={15} stroke="var(--fg-muted)" fill="none" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
              <ellipse cx={12} cy={5} rx={9} ry={3} />
              <path d="M3 5v14c0 1.66 4.03 3 9 3s9-1.34 9-3V5" />
              <path d="M3 12c0 1.66 4.03 3 9 3s9-1.34 9-3" />
            </svg>
            Discovery Results
          </div>

          {!result && !crawling && (
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', border: '2px dashed var(--border)', borderRadius: 8, padding: '40px 20px', textAlign: 'center', color: 'var(--fg-subtle)', minHeight: 240 }}>
              <svg viewBox="0 0 24 24" width={32} height={32} stroke="var(--border)" fill="none" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" style={{ marginBottom: 12 }}>
                <circle cx={11} cy={11} r={8} />
                <line x1={21} y1={21} x2={16.65} y2={16.65} />
              </svg>
              <div style={{ fontSize: 13 }}>No data extracted yet</div>
              <div style={{ fontSize: 11, marginTop: 4 }}>Start a crawl to see results</div>
            </div>
          )}

          {crawling && !result && (
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', border: '2px dashed var(--border)', borderRadius: 8, padding: '40px 20px', textAlign: 'center', color: 'var(--fg-subtle)', minHeight: 240 }}>
              <svg viewBox="0 0 24 24" width={32} height={32} stroke="#1565C0" fill="none" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" style={{ marginBottom: 12, animation: 'spin 1.5s linear infinite' }}>
                <path d="M21 12a9 9 0 11-6.219-8.56" />
              </svg>
              <div style={{ fontSize: 13 }}>Processing...</div>
              <div style={{ fontSize: 11, marginTop: 4 }}>Analyzing target structure</div>
            </div>
          )}

          {result && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, background: '#dcfce7', borderRadius: 6, padding: '10px 12px', fontSize: 12, fontWeight: 500, color: '#166534' }}>
                <svg viewBox="0 0 24 24" width={14} height={14} stroke="#16a34a" fill="none" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                Successfully extracted 1 dataset
              </div>
              <div style={{ border: '1px solid var(--border)', borderRadius: 8, overflow: 'hidden' }}>
                <div style={{ padding: '14px 14px 10px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                    <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 10, fontWeight: 500, padding: '2px 7px', borderRadius: 4, background: '#fff9c4', color: '#f57f17' }}>JSON</span>
                    <span style={{ fontSize: 10, color: 'var(--fg-subtle)' }}>Just now</span>
                  </div>
                  <div style={{ fontWeight: 600, fontSize: 13, color: 'var(--fg)', marginBottom: 4 }}>Global Energy Consumption Statistics 2024</div>
                  <div style={{ fontSize: 11, color: 'var(--fg-muted)', marginBottom: 10, lineHeight: 1.5 }}>Extracted energy usage data across 150 countries with quarterly projections.</div>
                  <div style={{ display: 'flex', gap: 6 }}>
                    <span style={{ fontSize: 10, background: 'var(--bg-muted)', color: 'var(--fg-muted)', padding: '2px 8px', borderRadius: 4 }}>4 Cols</span>
                    <span style={{ fontSize: 10, background: 'var(--bg-muted)', color: 'var(--fg-muted)', padding: '2px 8px', borderRadius: 4 }}>125 MB</span>
                  </div>
                </div>
              </div>
              <button style={{ width: '100%', background: '#1565C0', color: '#fff', border: 'none', borderRadius: 6, padding: 10, fontSize: 13, fontWeight: 500, cursor: 'pointer' }}>View Details</button>
              <button onClick={() => { setResult(false); setLogs([]); setProgress(0) }} style={{ width: '100%', background: 'var(--bg-card)', color: 'var(--fg-muted)', border: '1px solid var(--border)', borderRadius: 6, padding: 10, fontSize: 13, fontWeight: 500, cursor: 'pointer' }}>
                ↺ Crawl Again
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
