import { useState } from 'react'
import { type Page } from '../App'

interface NotebookDetailPageProps {
  notebookId: number
  setPage: (p: Page) => void
}

const NOTEBOOKS_DATA = [
  { id: 1, title: 'Titanic: Machine Learning from Disaster', author: 'Will Cukierski', language: 'Python', lastSaved: '2 minutes ago' },
  { id: 2, title: 'House Prices: Advanced Regression Techniques', author: 'Amy Jin', language: 'R', lastSaved: '1 hour ago' },
  { id: 3, title: 'Deep Learning for Image Classification', author: 'Francois Chollet', language: 'Python', lastSaved: '5 hours ago' },
]

function CellHeader({ num, time, running, executed, onRun }: { num: number; time: string; running: boolean; executed: boolean; onRun: () => void }) {
  return (
    <div style={{ background: 'rgba(241,245,249,.5)', padding: '6px 14px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #e2e8f0' }}>
      <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 11, color: '#94a3b8' }}>In [{num}]:</span>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        {running
          ? <span style={{ fontSize: 11, color: '#1565C0' }}>● Running...</span>
          : time && executed && <span style={{ fontSize: 11, color: '#16a34a' }}>{time}</span>
        }
        <button
          onClick={onRun}
          style={{ background: 'none', border: '1px solid #e2e8f0', borderRadius: 4, padding: '2px 8px', fontSize: 11, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 4, color: '#475569' }}
        >
          <svg viewBox="0 0 24 24" width={10} height={10} stroke="none" fill="#475569">
            <polygon points="5 3 19 12 5 21 5 3" />
          </svg>
          Run
        </button>
      </div>
    </div>
  )
}

export default function NotebookDetailPage({ notebookId, setPage }: NotebookDetailPageProps) {
  const nb = NOTEBOOKS_DATA.find(n => n.id === notebookId) || NOTEBOOKS_DATA[0]
  const [runningCell, setRunningCell] = useState<number | null>(null)
  const [executedCells, setExecutedCells] = useState<Set<number>>(new Set([1, 2, 3]))

  const runCell = (id: number) => {
    setRunningCell(id)
    setTimeout(() => {
      setRunningCell(null)
      setExecutedCells(prev => new Set([...prev, id]))
    }, 1200)
  }

  return (
    <div style={{ height: '100vh', display: 'flex', flexDirection: 'column', background: '#fafafa', overflow: 'hidden' }}>
      {/* Toolbar */}
      <div style={{ background: '#fff', borderBottom: '1px solid #e2e8f0', padding: '0 16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 52, flexShrink: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <button
            onClick={() => setPage('notebooks')}
            style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 6, borderRadius: 6, display: 'flex', color: '#475569' }}
          >
            <svg viewBox="0 0 24 24" width={18} height={18} stroke="#475569" fill="none" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>
          <div>
            <div style={{ fontWeight: 700, fontSize: 13, color: '#212121', display: 'flex', alignItems: 'center', gap: 8 }}>
              {nb.title}
              <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 10, background: '#f1f5f9', color: '#64748b', padding: '1px 7px', borderRadius: 4, fontWeight: 400 }}>{nb.language}</span>
            </div>
            <div style={{ fontSize: 11, color: '#94a3b8' }}>Last saved {nb.lastSaved} · by {nb.author}</div>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <button style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 6, padding: '6px 12px', fontSize: 12, fontWeight: 500, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 5, color: '#475569' }}>
            <svg viewBox="0 0 24 24" width={13} height={13} stroke="#475569" fill="none" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
              <path d="M19 21H5a2 2 0 01-2-2V5a2 2 0 012-2h11l5 5v11a2 2 0 01-2 2z" />
              <polyline points="17 21 17 13 7 13 7 21" />
              <polyline points="7 3 7 8 15 8" />
            </svg>
            Save Version
          </button>
          <button
            onClick={() => { setRunningCell(-1); setTimeout(() => setRunningCell(null), 2000) }}
            style={{ background: '#1565C0', color: '#fff', border: 'none', borderRadius: 6, padding: '6px 14px', fontSize: 12, fontWeight: 500, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 5 }}
          >
            <svg viewBox="0 0 24 24" width={13} height={13} stroke="#fff" fill="none" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
              <polygon points="5 3 19 12 5 21 5 3" />
            </svg>
            Run All
          </button>
          <button style={{ background: 'none', border: 'none', padding: 6, cursor: 'pointer', borderRadius: 6 }}>
            <svg viewBox="0 0 24 24" width={16} height={16} stroke="#64748b" fill="none" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
              <circle cx={12} cy={12} r={3} />
              <path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z" />
            </svg>
          </button>
        </div>
      </div>

      {/* Body */}
      <div style={{ flex: 1, display: 'flex', overflow: 'hidden' }}>
        {/* Sidebar — files */}
        <div style={{ width: 220, borderRight: '1px solid #e2e8f0', background: '#fff', display: 'flex', flexDirection: 'column', flexShrink: 0 }}>
          <div style={{ padding: '10px 14px', fontSize: 11, fontWeight: 600, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '.05em', borderBottom: '1px solid #e2e8f0' }}>Input</div>
          <div style={{ padding: 8 }}>
            {[{ label: 'train.csv', color: '#f97316' }, { label: 'test.csv', color: '#f97316' }].map(f => (
              <div
                key={f.label}
                style={{ display: 'flex', alignItems: 'center', gap: 7, padding: '6px 8px', borderRadius: 5, cursor: 'pointer', fontSize: 12 }}
                onMouseEnter={e => (e.currentTarget.style.background = '#f1f5f9')}
                onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
              >
                <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 10, color: f.color, fontWeight: 600 }}>csv</span>
                <span style={{ color: '#475569' }}>{f.label}</span>
              </div>
            ))}
          </div>
          <div style={{ padding: '10px 14px', fontSize: 11, fontWeight: 600, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '.05em', borderTop: '1px solid #e2e8f0', borderBottom: '1px solid #e2e8f0' }}>Output</div>
          <div style={{ padding: 8 }}>
            <div
              style={{ display: 'flex', alignItems: 'center', gap: 7, padding: '6px 8px', borderRadius: 5, cursor: 'pointer', fontSize: 12 }}
              onMouseEnter={e => (e.currentTarget.style.background = '#f1f5f9')}
              onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
            >
              <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 10, color: '#22c55e', fontWeight: 600 }}>csv</span>
              <span style={{ color: '#475569' }}>submission.csv</span>
            </div>
          </div>
        </div>

        {/* Cells */}
        <div style={{ flex: 1, overflowY: 'auto', padding: 24 }}>
          <div style={{ maxWidth: 800, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 16 }}>
            {/* Markdown cell */}
            <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 8, padding: '20px 24px' }}>
              <h2 style={{ fontSize: 22, fontWeight: 700, margin: '0 0 10px', letterSpacing: '-0.01em' }}>{nb.title} — EDA & Prediction</h2>
              <p style={{ fontSize: 13, color: '#64748b', lineHeight: 1.7, margin: 0 }}>
                This notebook explores the dataset to build predictive models using machine learning. We start with exploratory data analysis, then apply feature engineering and model selection.
              </p>
            </div>

            {/* Code cell 1 */}
            <div style={{ border: '1px solid #e2e8f0', borderRadius: 8, overflow: 'hidden', boxShadow: '0 1px 3px rgba(0,0,0,.04)' }}>
              <CellHeader num={1} time="0.4s" running={runningCell === 1} executed={executedCells.has(1)} onRun={() => runCell(1)} />
              <div style={{ background: '#0f172a', padding: '14px 16px', fontFamily: "'JetBrains Mono',monospace", fontSize: 12, lineHeight: 1.8, color: '#e2e8f0' }}>
                <span style={{ color: '#a78bfa' }}>import</span>{' numpy '}<span style={{ color: '#a78bfa' }}>as</span>{' np'}<br />
                <span style={{ color: '#a78bfa' }}>import</span>{' pandas '}<span style={{ color: '#a78bfa' }}>as</span>{' pd'}<br />
                <span style={{ color: '#a78bfa' }}>import</span>{' matplotlib.pyplot '}<span style={{ color: '#a78bfa' }}>as</span>{' plt'}<br />
                <span style={{ color: '#a78bfa' }}>import</span>{' seaborn '}<span style={{ color: '#a78bfa' }}>as</span>{' sns'}
              </div>
            </div>

            {/* Code cell 2 with table output */}
            <div style={{ border: '1px solid #e2e8f0', borderRadius: 8, overflow: 'hidden', boxShadow: '0 1px 3px rgba(0,0,0,.04)' }}>
              <CellHeader num={2} time="1.2s" running={runningCell === 2} executed={executedCells.has(2)} onRun={() => runCell(2)} />
              <div style={{ background: '#0f172a', padding: '14px 16px', fontFamily: "'JetBrains Mono',monospace", fontSize: 12, lineHeight: 1.8, color: '#e2e8f0' }}>
                {'df = pd.read_csv('}<span style={{ color: '#4ade80' }}>'/kaggle/input/titanic/train.csv'</span>{')'}<br />
                {'df.head()'}
              </div>
              {executedCells.has(2) && (
                <div style={{ padding: '12px 14px', borderTop: '1px solid #e2e8f0', background: '#fff', overflowX: 'auto' }}>
                  <table style={{ fontSize: 11, borderCollapse: 'collapse', whiteSpace: 'nowrap', fontFamily: "'JetBrains Mono',monospace" }}>
                    <thead>
                      <tr style={{ background: '#f8fafc' }}>
                        {['', 'PassengerId', 'Survived', 'Pclass', 'Name', 'Sex', 'Age'].map(h => (
                          <th key={h} style={{ padding: '5px 10px', textAlign: 'left', color: '#64748b', fontWeight: 600, borderBottom: '1px solid #e2e8f0', fontSize: 10 }}>{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        [0, 1, 0, 3, 'Braund, Mr. Owen Harris', 'male', 22],
                        [1, 2, 1, 1, 'Cumings, Mrs. John Bradley', 'female', 38],
                        [2, 3, 1, 3, 'Heikkinen, Miss. Laina', 'female', 26],
                      ].map((row, i) => (
                        <tr key={i} style={{ borderBottom: '1px solid #f1f5f9' }}>
                          {row.map((cell, j) => (
                            <td key={j} style={{ padding: '5px 10px', color: j === 0 ? '#94a3b8' : '#475569' }}>{String(cell)}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            {/* Code cell 3 with chart */}
            <div style={{ border: '1px solid #e2e8f0', borderRadius: 8, overflow: 'hidden', boxShadow: '0 1px 3px rgba(0,0,0,.04)' }}>
              <CellHeader num={3} time="2.5s" running={runningCell === 3} executed={executedCells.has(3)} onRun={() => runCell(3)} />
              <div style={{ background: '#0f172a', padding: '14px 16px', fontFamily: "'JetBrains Mono',monospace", fontSize: 12, lineHeight: 1.8, color: '#e2e8f0' }}>
                {'sns.countplot(data=df, x='}<span style={{ color: '#4ade80' }}>"Survived"</span>{', palette='}<span style={{ color: '#4ade80' }}>"Set2"</span>{')'}<br />
                {'plt.title('}<span style={{ color: '#4ade80' }}>"Survival Distribution"</span>{')'}<br />
                {'plt.show()'}
              </div>
              {executedCells.has(3) && (
                <div style={{ borderTop: '1px solid #e2e8f0', background: '#fff', padding: 20, display: 'flex', justifyContent: 'center' }}>
                  <svg viewBox="0 0 320 160" width={320} height={160} style={{ fontFamily: "'Inter',sans-serif" }}>
                    <line x1={40} y1={10} x2={40} y2={130} stroke="#e2e8f0" strokeWidth={1} />
                    <line x1={40} y1={130} x2={300} y2={130} stroke="#e2e8f0" strokeWidth={1} />
                    <rect x={70} y={40} width={60} height={90} fill="#bbdefb" rx={3} />
                    <rect x={180} y={70} width={60} height={60} fill="#c8e6c9" rx={3} />
                    <text x={100} y={148} textAnchor="middle" fontSize={10} fill="#94a3b8">Did not survive</text>
                    <text x={210} y={148} textAnchor="middle" fontSize={10} fill="#94a3b8">Survived</text>
                    <text x={100} y={35} textAnchor="middle" fontSize={10} fill="#475569" fontWeight={600}>549</text>
                    <text x={210} y={65} textAnchor="middle" fontSize={10} fill="#475569" fontWeight={600}>342</text>
                    <text x={170} y={18} textAnchor="middle" fontSize={11} fill="#212121" fontWeight={600}>Survival Distribution</text>
                  </svg>
                </div>
              )}
            </div>

            {/* Empty cell with blinking cursor */}
            <div style={{ border: '2px dashed #e2e8f0', borderRadius: 8, overflow: 'hidden', opacity: 0.6 }}>
              <div style={{ background: '#0f172a', padding: '14px 16px', fontFamily: "'JetBrains Mono',monospace", fontSize: 12, color: '#475569' }}>
                <span style={{ borderRight: '2px solid #94a3b8', paddingRight: 1, animation: 'blink 1.1s step-end infinite' }}>&nbsp;</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
