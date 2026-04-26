// DataNexus — Notebooks Page
// Exports: NotebooksPage

const NOTEBOOKS = [
  { id: 1, title: 'Titanic: Machine Learning from Disaster', author: 'Will Cukierski', language: 'Python', votes: 1250, comments: 45, views: 15000, lastRun: '2 hours ago', tags: ['Beginner', 'Classification', 'Tutorial'] },
  { id: 2, title: 'House Prices: Advanced Regression Techniques', author: 'Amy Jin', language: 'R', votes: 890, comments: 32, views: 8900, lastRun: '5 hours ago', tags: ['Regression', 'Housing', 'EDA'] },
  { id: 3, title: 'Deep Learning for Image Classification', author: 'Francois Chollet', language: 'Python', votes: 3200, comments: 120, views: 45000, lastRun: '1 day ago', tags: ['Deep Learning', 'Computer Vision', 'Keras'] },
  { id: 4, title: 'Credit Card Fraud Detection', author: 'Andrea Dal Pozzolo', language: 'Python', votes: 1500, comments: 60, views: 22000, lastRun: '3 days ago', tags: ['Finance', 'Anomaly Detection', 'Imbalanced Data'] },
  { id: 5, title: 'Twitter Sentiment Analysis with BERT', author: 'Soier', language: 'Python', votes: 980, comments: 25, views: 11000, lastRun: '1 week ago', tags: ['NLP', 'Sentiment Analysis', 'BERT'] },
];

function NotebooksPage({ setPage }) {
  const [search, setSearch] = React.useState('');
  const filtered = NOTEBOOKS.filter(n => n.title.toLowerCase().includes(search.toLowerCase()));

  return React.createElement('div', { style: { maxWidth: 900, margin: '0 auto', padding: '32px 24px' } },
    React.createElement('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 24, flexWrap: 'wrap', gap: 12 } },
      React.createElement('div', null,
        React.createElement('h1', { style: { fontSize: 26, fontWeight: 700, margin: '0 0 4px' } }, 'Notebooks'),
        React.createElement('p', { style: { fontSize: 13, color: '#64748b', margin: 0 } }, 'Explore, analyze, and share code with the community.')
      ),
      React.createElement('button', { style: { background: '#1565C0', color: '#fff', border: 'none', borderRadius: 6, padding: '9px 16px', fontSize: 13, fontWeight: 500, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6, fontFamily: "'Inter',sans-serif" } },
        '+ New Notebook'
      )
    ),

    // Search + filters
    React.createElement('div', { style: { display: 'flex', gap: 10, marginBottom: 24 } },
      React.createElement('div', { style: { position: 'relative', flex: 1, maxWidth: 360 } },
        React.createElement('svg', { viewBox: '0 0 24 24', width: 13, height: 13, stroke: '#94a3b8', fill: 'none', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round', style: { position: 'absolute', left: 9, top: '50%', transform: 'translateY(-50%)' } },
          React.createElement('circle', { cx: 11, cy: 11, r: 8 }),
          React.createElement('line', { x1: 21, y1: 21, x2: 16.65, y2: 16.65 })
        ),
        React.createElement('input', {
          value: search, onChange: e => setSearch(e.target.value),
          placeholder: 'Search notebooks...',
          style: { width: '100%', padding: '8px 12px 8px 30px', border: '1px solid #e2e8f0', borderRadius: 6, fontSize: 13, fontFamily: "'Inter',sans-serif", boxSizing: 'border-box', outline: 'none' }
        })
      ),
      React.createElement('button', { style: { padding: '8px 14px', border: '1px solid #e2e8f0', borderRadius: 6, background: '#fff', fontSize: 13, cursor: 'pointer', fontFamily: "'Inter',sans-serif" } }, 'Your Work'),
      React.createElement('button', { style: { padding: '8px 14px', border: '1px solid #e2e8f0', borderRadius: 6, background: '#fff', fontSize: 13, cursor: 'pointer', fontFamily: "'Inter',sans-serif" } }, 'Filters')
    ),

    React.createElement('div', { style: { display: 'flex', flexDirection: 'column', gap: 10 } },
      filtered.map(nb => React.createElement('div', {
        key: nb.id,
        style: { background: '#fff', border: '1px solid #e2e8f0', borderRadius: 8, padding: '16px 20px', cursor: 'pointer', transition: 'box-shadow .15s' },
        onMouseEnter: e => e.currentTarget.style.boxShadow = '0 4px 6px -1px rgba(0,0,0,.07)',
        onMouseLeave: e => e.currentTarget.style.boxShadow = 'none'
      },
        React.createElement('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 16 } },
          React.createElement('div', { style: { flex: 1 } },
            React.createElement('div', { style: { display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 } },
              React.createElement('span', { style: { fontWeight: 600, fontSize: 14, color: '#212121' } }, nb.title),
              React.createElement('span', { style: { fontFamily: "'JetBrains Mono',monospace", fontSize: 10, fontWeight: 500, padding: '1px 7px', borderRadius: 4, background: '#f1f5f9', color: '#64748b' } }, nb.language)
            ),
            React.createElement('div', { style: { display: 'flex', alignItems: 'center', gap: 6, fontSize: 11, color: '#94a3b8' } },
              React.createElement('div', { style: { width: 18, height: 18, borderRadius: 9999, background: '#e3f2fd', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 9, fontWeight: 700, color: '#1565C0' } }, nb.author[0]),
              React.createElement('span', null, nb.author),
              React.createElement('span', null, '·'),
              React.createElement('span', null, 'Run ' + nb.lastRun)
            )
          ),
          React.createElement('div', { style: { display: 'flex', alignItems: 'center', gap: 14, fontSize: 12, color: '#94a3b8', flexShrink: 0 } },
            React.createElement('span', null, '♥ ' + nb.votes.toLocaleString()),
            React.createElement('span', null, '💬 ' + nb.comments)
          )
        ),
        React.createElement('div', { style: { display: 'flex', gap: 5, marginTop: 10, flexWrap: 'wrap' } },
          nb.tags.map(tag => React.createElement('span', { key: tag, style: { fontSize: 10, border: '1px solid #e2e8f0', color: '#64748b', padding: '2px 8px', borderRadius: 9999, background: '#fafafa' } }, tag))
        )
      ))
    )
  );
}

Object.assign(window, { NotebooksPage });
