// DataNexus — Notebook Detail Page (immersive full-screen editor)
// Exports: NotebookDetailPage

const NOTEBOOKS_DATA = [
  { id: 1, title: 'Titanic: Machine Learning from Disaster', author: 'Will Cukierski', language: 'Python', lastSaved: '2 minutes ago' },
  { id: 2, title: 'House Prices: Advanced Regression Techniques', author: 'Amy Jin', language: 'R', lastSaved: '1 hour ago' },
  { id: 3, title: 'Deep Learning for Image Classification', author: 'Francois Chollet', language: 'Python', lastSaved: '5 hours ago' },
];

function NotebookDetailPage({ notebookId, setPage }) {
  const nb = NOTEBOOKS_DATA.find(n => n.id === notebookId) || NOTEBOOKS_DATA[0];
  const [runningCell, setRunningCell] = React.useState(null);
  const [executedCells, setExecutedCells] = React.useState([1, 2, 3]);

  const runCell = (id) => {
    setRunningCell(id);
    setTimeout(() => {
      setRunningCell(null);
      setExecutedCells(prev => [...new Set([...prev, id])]);
    }, 1200);
  };

  const CellHeader = ({ num, time }) =>
    React.createElement('div', { style: { background: 'rgba(241,245,249,.5)', padding: '6px 14px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #e2e8f0' } },
      React.createElement('span', { style: { fontFamily: "'JetBrains Mono',monospace", fontSize: 11, color: '#94a3b8' } }, `In [${num}]:`),
      React.createElement('div', { style: { display: 'flex', alignItems: 'center', gap: 8 } },
        runningCell === num
          ? React.createElement('span', { style: { fontSize: 11, color: '#1565C0' } }, '● Running...')
          : time && executedCells.includes(num) && React.createElement('span', { style: { fontSize: 11, color: '#16a34a' } }, time),
        React.createElement('button', {
          onClick: () => runCell(num),
          style: { background: 'none', border: '1px solid #e2e8f0', borderRadius: 4, padding: '2px 8px', fontSize: 11, cursor: 'pointer', fontFamily: "'Inter',sans-serif", display: 'flex', alignItems: 'center', gap: 4, color: '#475569' }
        },
          React.createElement('svg', { viewBox: '0 0 24 24', width: 10, height: 10, stroke: 'none', fill: '#475569' }, React.createElement('polygon', { points: '5 3 19 12 5 21 5 3' })),
          'Run'
        )
      )
    );

  return React.createElement('div', { style: { height: '100vh', display: 'flex', flexDirection: 'column', background: '#fafafa', overflow: 'hidden' } },
    // Toolbar
    React.createElement('div', { style: { background: '#fff', borderBottom: '1px solid #e2e8f0', padding: '0 16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 52, flexShrink: 0 } },
      React.createElement('div', { style: { display: 'flex', alignItems: 'center', gap: 12 } },
        React.createElement('button', {
          onClick: () => setPage('notebooks'),
          style: { background: 'none', border: 'none', cursor: 'pointer', padding: '6px', borderRadius: 6, display: 'flex', color: '#475569' }
        },
          React.createElement('svg', { viewBox: '0 0 24 24', width: 18, height: 18, stroke: '#475569', fill: 'none', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' },
            React.createElement('polyline', { points: '15 18 9 12 15 6' })
          )
        ),
        React.createElement('div', null,
          React.createElement('div', { style: { fontWeight: 700, fontSize: 13, color: '#212121', display: 'flex', alignItems: 'center', gap: 8 } },
            nb.title,
            React.createElement('span', { style: { fontFamily: "'JetBrains Mono',monospace", fontSize: 10, background: '#f1f5f9', color: '#64748b', padding: '1px 7px', borderRadius: 4, fontWeight: 400 } }, nb.language)
          ),
          React.createElement('div', { style: { fontSize: 11, color: '#94a3b8' } }, `Last saved ${nb.lastSaved} · by ${nb.author}`)
        )
      ),
      React.createElement('div', { style: { display: 'flex', alignItems: 'center', gap: 8 } },
        React.createElement('button', { style: { background: '#fff', border: '1px solid #e2e8f0', borderRadius: 6, padding: '6px 12px', fontSize: 12, fontWeight: 500, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 5, fontFamily: "'Inter',sans-serif", color: '#475569' } },
          React.createElement('svg', { viewBox: '0 0 24 24', width: 13, height: 13, stroke: '#475569', fill: 'none', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' },
            React.createElement('path', { d: 'M19 21H5a2 2 0 01-2-2V5a2 2 0 012-2h11l5 5v11a2 2 0 01-2 2z' }),
            React.createElement('polyline', { points: '17 21 17 13 7 13 7 21' }),
            React.createElement('polyline', { points: '7 3 7 8 15 8' })
          ),
          'Save Version'
        ),
        React.createElement('button', { onClick: () => { setRunningCell('all'); setTimeout(() => setRunningCell(null), 2000); }, style: { background: '#1565C0', color: '#fff', border: 'none', borderRadius: 6, padding: '6px 14px', fontSize: 12, fontWeight: 500, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 5, fontFamily: "'Inter',sans-serif" } },
          React.createElement('svg', { viewBox: '0 0 24 24', width: 13, height: 13, stroke: '#fff', fill: 'none', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' },
            React.createElement('polygon', { points: '5 3 19 12 5 21 5 3' })
          ),
          'Run All'
        ),
        React.createElement('button', { style: { background: 'none', border: 'none', padding: '6px', cursor: 'pointer', borderRadius: 6, color: '#475569' } },
          React.createElement('svg', { viewBox: '0 0 24 24', width: 16, height: 16, stroke: '#64748b', fill: 'none', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' },
            React.createElement('circle', { cx: 12, cy: 12, r: 3 }),
            React.createElement('path', { d: 'M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z' })
          )
        )
      )
    ),

    // Body
    React.createElement('div', { style: { flex: 1, display: 'flex', overflow: 'hidden' } },
      // Sidebar — files
      React.createElement('div', { style: { width: 220, borderRight: '1px solid #e2e8f0', background: '#fff', display: 'flex', flexDirection: 'column', flexShrink: 0 } },
        React.createElement('div', { style: { padding: '10px 14px', fontSize: 11, fontWeight: 600, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '.05em', borderBottom: '1px solid #e2e8f0' } }, 'Input'),
        React.createElement('div', { style: { padding: 8 } },
          [{ label: 'train.csv', color: '#f97316' }, { label: 'test.csv', color: '#f97316' }].map(f =>
            React.createElement('div', { key: f.label, style: { display: 'flex', alignItems: 'center', gap: 7, padding: '6px 8px', borderRadius: 5, cursor: 'pointer', fontSize: 12 },
              onMouseEnter: e => e.currentTarget.style.background = '#f1f5f9',
              onMouseLeave: e => e.currentTarget.style.background = 'transparent'
            },
              React.createElement('span', { style: { fontFamily: "'JetBrains Mono',monospace", fontSize: 10, color: f.color, fontWeight: 600 } }, 'csv'),
              React.createElement('span', { style: { color: '#475569' } }, f.label)
            )
          )
        ),
        React.createElement('div', { style: { padding: '10px 14px', fontSize: 11, fontWeight: 600, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '.05em', borderTop: '1px solid #e2e8f0', borderBottom: '1px solid #e2e8f0' } }, 'Output'),
        React.createElement('div', { style: { padding: 8 } },
          React.createElement('div', { style: { display: 'flex', alignItems: 'center', gap: 7, padding: '6px 8px', borderRadius: 5, cursor: 'pointer', fontSize: 12 },
            onMouseEnter: e => e.currentTarget.style.background = '#f1f5f9',
            onMouseLeave: e => e.currentTarget.style.background = 'transparent'
          },
            React.createElement('span', { style: { fontFamily: "'JetBrains Mono',monospace", fontSize: 10, color: '#22c55e', fontWeight: 600 } }, 'csv'),
            React.createElement('span', { style: { color: '#475569' } }, 'submission.csv')
          )
        )
      ),

      // Cells
      React.createElement('div', { style: { flex: 1, overflowY: 'auto', padding: '24px' } },
        React.createElement('div', { style: { maxWidth: 800, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 16 } },

          // Markdown cell
          React.createElement('div', { style: { background: '#fff', border: '1px solid #e2e8f0', borderRadius: 8, padding: '20px 24px' } },
            React.createElement('h2', { style: { fontSize: 22, fontWeight: 700, margin: '0 0 10px', letterSpacing: '-0.01em' } }, nb.title + ' — EDA & Prediction'),
            React.createElement('p', { style: { fontSize: 13, color: '#64748b', lineHeight: 1.7, margin: 0 } }, 'This notebook explores the dataset to build predictive models using machine learning. We start with exploratory data analysis, then apply feature engineering and model selection.')
          ),

          // Code cell 1
          React.createElement('div', { style: { border: '1px solid #e2e8f0', borderRadius: 8, overflow: 'hidden', boxShadow: '0 1px 3px rgba(0,0,0,.04)' } },
            React.createElement(CellHeader, { num: 1, time: '0.4s' }),
            React.createElement('div', { style: { background: '#0f172a', padding: '14px 16px', fontFamily: "'JetBrains Mono',monospace", fontSize: 12, lineHeight: 1.8, color: '#e2e8f0' } },
              React.createElement('span', { style: { color: '#a78bfa' } }, 'import'), ' numpy ', React.createElement('span', { style: { color: '#a78bfa' } }, 'as'), ' np', React.createElement('br'),
              React.createElement('span', { style: { color: '#a78bfa' } }, 'import'), ' pandas ', React.createElement('span', { style: { color: '#a78bfa' } }, 'as'), ' pd', React.createElement('br'),
              React.createElement('span', { style: { color: '#a78bfa' } }, 'import'), ' matplotlib.pyplot ', React.createElement('span', { style: { color: '#a78bfa' } }, 'as'), ' plt', React.createElement('br'),
              React.createElement('span', { style: { color: '#a78bfa' } }, 'import'), ' seaborn ', React.createElement('span', { style: { color: '#a78bfa' } }, 'as'), ' sns'
            )
          ),

          // Code cell 2 with table output
          React.createElement('div', { style: { border: '1px solid #e2e8f0', borderRadius: 8, overflow: 'hidden', boxShadow: '0 1px 3px rgba(0,0,0,.04)' } },
            React.createElement(CellHeader, { num: 2, time: '1.2s' }),
            React.createElement('div', { style: { background: '#0f172a', padding: '14px 16px', fontFamily: "'JetBrains Mono',monospace", fontSize: 12, lineHeight: 1.8, color: '#e2e8f0' } },
              'df = pd.read_csv(', React.createElement('span', { style: { color: '#4ade80' } }, "'/kaggle/input/titanic/train.csv'"), ')', React.createElement('br'),
              'df.head()'
            ),
            executedCells.includes(2) && React.createElement('div', { style: { padding: '12px 14px', borderTop: '1px solid #e2e8f0', background: '#fff', overflowX: 'auto' } },
              React.createElement('table', { style: { fontSize: 11, borderCollapse: 'collapse', whiteSpace: 'nowrap', fontFamily: "'JetBrains Mono',monospace" } },
                React.createElement('thead', null,
                  React.createElement('tr', { style: { background: '#f8fafc' } },
                    ['', 'PassengerId', 'Survived', 'Pclass', 'Name', 'Sex', 'Age'].map(h => React.createElement('th', { key: h, style: { padding: '5px 10px', textAlign: 'left', color: '#64748b', fontWeight: 600, borderBottom: '1px solid #e2e8f0', fontSize: 10 } }, h))
                  )
                ),
                React.createElement('tbody', null,
                  [
                    [0, 1, 0, 3, 'Braund, Mr. Owen Harris', 'male', 22],
                    [1, 2, 1, 1, 'Cumings, Mrs. John Bradley', 'female', 38],
                    [2, 3, 1, 3, 'Heikkinen, Miss. Laina', 'female', 26],
                  ].map((row, i) => React.createElement('tr', { key: i, style: { borderBottom: '1px solid #f1f5f9' } },
                    row.map((cell, j) => React.createElement('td', { key: j, style: { padding: '5px 10px', color: j === 0 ? '#94a3b8' : '#475569' } }, String(cell)))
                  ))
                )
              )
            )
          ),

          // Code cell 3 with plot placeholder
          React.createElement('div', { style: { border: '1px solid #e2e8f0', borderRadius: 8, overflow: 'hidden', boxShadow: '0 1px 3px rgba(0,0,0,.04)' } },
            React.createElement(CellHeader, { num: 3, time: '2.5s' }),
            React.createElement('div', { style: { background: '#0f172a', padding: '14px 16px', fontFamily: "'JetBrains Mono',monospace", fontSize: 12, lineHeight: 1.8, color: '#e2e8f0' } },
              'sns.countplot(data=df, x=', React.createElement('span', { style: { color: '#4ade80' } }, "'Survived'"), ', palette=', React.createElement('span', { style: { color: '#4ade80' } }, "'Set2'"), ')', React.createElement('br'),
              'plt.title(', React.createElement('span', { style: { color: '#4ade80' } }, "'Survival Distribution'"), ')', React.createElement('br'),
              'plt.show()'
            ),
            executedCells.includes(3) && React.createElement('div', { style: { borderTop: '1px solid #e2e8f0', background: '#fff', padding: 20, display: 'flex', justifyContent: 'center' } },
              // SVG bar chart placeholder
              React.createElement('svg', { viewBox: '0 0 320 160', width: 320, height: 160, style: { fontFamily: "'Inter',sans-serif" } },
                // Axes
                React.createElement('line', { x1: 40, y1: 10, x2: 40, y2: 130, stroke: '#e2e8f0', strokeWidth: 1 }),
                React.createElement('line', { x1: 40, y1: 130, x2: 300, y2: 130, stroke: '#e2e8f0', strokeWidth: 1 }),
                // Bars
                React.createElement('rect', { x: 70, y: 40, width: 60, height: 90, fill: '#bbdefb', rx: 3 }),
                React.createElement('rect', { x: 180, y: 70, width: 60, height: 60, fill: '#c8e6c9', rx: 3 }),
                // Labels
                React.createElement('text', { x: 100, y: 148, textAnchor: 'middle', fontSize: 10, fill: '#94a3b8' }, 'Did not survive'),
                React.createElement('text', { x: 210, y: 148, textAnchor: 'middle', fontSize: 10, fill: '#94a3b8' }, 'Survived'),
                React.createElement('text', { x: 100, y: 35, textAnchor: 'middle', fontSize: 10, fill: '#475569', fontWeight: 600 }, '549'),
                React.createElement('text', { x: 210, y: 65, textAnchor: 'middle', fontSize: 10, fill: '#475569', fontWeight: 600 }, '342'),
                React.createElement('text', { x: 170, y: 18, textAnchor: 'middle', fontSize: 11, fill: '#212121', fontWeight: 600 }, 'Survival Distribution')
              )
            )
          ),

          // Code cell 4 (empty / cursor)
          React.createElement('div', { style: { border: '2px dashed #e2e8f0', borderRadius: 8, overflow: 'hidden', opacity: 0.6 } },
            React.createElement('div', { style: { background: '#0f172a', padding: '14px 16px', fontFamily: "'JetBrains Mono',monospace", fontSize: 12, color: '#475569' } },
              React.createElement('span', { style: { borderRight: '2px solid #94a3b8', paddingRight: 1, animation: 'blink 1.1s step-end infinite' } }, '\u00a0'),
              React.createElement('style', null, '@keyframes blink { 50% { border-color: transparent; } }')
            )
          )
        )
      )
    )
  );
}

Object.assign(window, { NotebookDetailPage });
