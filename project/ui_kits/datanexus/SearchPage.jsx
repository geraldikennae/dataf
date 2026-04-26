// DataNexus — Search / Browse Page
// Exports: SearchPage

function SearchPage({ setPage }) {
  const [query, setQuery] = React.useState('');
  const [activeFormat, setActiveFormat] = React.useState('All');
  const formats = ['All', 'CSV', 'JSON', 'Parquet', 'SQL'];

  const filtered = MOCK_DATASETS.filter(ds =>
    (activeFormat === 'All' || ds.format === activeFormat) &&
    (query === '' || ds.title.toLowerCase().includes(query.toLowerCase()) || ds.tags.some(t => t.includes(query.toLowerCase())))
  );

  return React.createElement('div', { style: { maxWidth: 1100, margin: '0 auto', padding: '32px 24px', display: 'grid', gridTemplateColumns: '220px 1fr', gap: 32 } },
    // Sidebar filters
    React.createElement('aside', null,
      React.createElement('div', { style: { background: '#fff', border: '1px solid #e2e8f0', borderRadius: 8, padding: 16, marginBottom: 14 } },
        React.createElement('div', { style: { fontSize: 11, fontWeight: 600, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '.06em', marginBottom: 10 } }, 'Format'),
        formats.map(f =>
          React.createElement('button', {
            key: f,
            onClick: () => setActiveFormat(f),
            style: { display: 'block', width: '100%', textAlign: 'left', padding: '6px 10px', borderRadius: 6, border: 'none', background: activeFormat === f ? '#e3f2fd' : 'transparent', color: activeFormat === f ? '#1565C0' : '#475569', fontSize: 13, fontWeight: activeFormat === f ? 600 : 400, cursor: 'pointer', fontFamily: "'Inter',sans-serif", marginBottom: 2 }
          }, f)
        )
      ),
      React.createElement('div', { style: { background: '#fff', border: '1px solid #e2e8f0', borderRadius: 8, padding: 16 } },
        React.createElement('div', { style: { fontSize: 11, fontWeight: 600, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '.06em', marginBottom: 10 } }, 'Topics'),
        ['climate', 'finance', 'genomics', 'nlp', 'mobility', 'satellite'].map(t =>
          React.createElement('button', {
            key: t,
            onClick: () => setQuery(t),
            style: { display: 'inline-flex', margin: '0 4px 4px 0', padding: '3px 10px', borderRadius: 9999, border: '1px solid #e2e8f0', background: '#f8fafc', color: '#64748b', fontSize: 11, cursor: 'pointer', fontFamily: "'Inter',sans-serif" }
          }, '#' + t)
        )
      )
    ),

    // Results
    React.createElement('div', null,
      // Search bar
      React.createElement('div', { style: { display: 'flex', gap: 10, marginBottom: 20 } },
        React.createElement('div', { style: { position: 'relative', flex: 1 } },
          React.createElement('svg', { viewBox: '0 0 24 24', width: 14, height: 14, stroke: '#94a3b8', fill: 'none', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round', style: { position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)' } },
            React.createElement('circle', { cx: 11, cy: 11, r: 8 }),
            React.createElement('line', { x1: 21, y1: 21, x2: 16.65, y2: 16.65 })
          ),
          React.createElement('input', {
            value: query, onChange: e => setQuery(e.target.value),
            placeholder: 'Search datasets...',
            style: { width: '100%', padding: '9px 12px 9px 34px', border: '1px solid #e2e8f0', borderRadius: 6, fontSize: 13, fontFamily: "'Inter',sans-serif", boxSizing: 'border-box', outline: 'none' }
          })
        ),
        React.createElement('button', { style: { padding: '9px 14px', border: '1px solid #e2e8f0', borderRadius: 6, background: '#fff', fontSize: 13, cursor: 'pointer', fontFamily: "'Inter',sans-serif" } }, 'Newest'),
        React.createElement('button', { style: { padding: '9px 14px', border: '1px solid #e2e8f0', borderRadius: 6, background: '#fff', fontSize: 13, cursor: 'pointer', fontFamily: "'Inter',sans-serif" } }, 'Most Downloaded')
      ),

      React.createElement('div', { style: { fontSize: 12, color: '#94a3b8', marginBottom: 14 } }, filtered.length + ' datasets'),

      React.createElement('div', { style: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(280px,1fr))', gap: 16 } },
        filtered.map(ds =>
          React.createElement(DatasetCard, { key: ds.id, dataset: ds, onClick: () => setPage('dataset-' + ds.id) })
        )
      ),
      filtered.length === 0 && React.createElement('div', { style: { textAlign: 'center', padding: '60px 0', color: '#94a3b8', fontSize: 14 } }, 'No datasets match your search.')
    )
  );
}

Object.assign(window, { SearchPage });
