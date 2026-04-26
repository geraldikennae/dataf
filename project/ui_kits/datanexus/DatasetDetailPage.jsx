// DataNexus — Dataset Detail Page
// Exports: DatasetDetailPage

function DatasetDetailPage({ datasetId, setPage }) {
  const [activeTab, setActiveTab] = React.useState('preview');
  const dataset = MOCK_DATASETS.find(d => d.id === datasetId) || MOCK_DATASETS[0];

  const FORMAT_COLORS = { CSV: { bg: '#bbdefb', color: '#1565c0' }, JSON: { bg: '#fff9c4', color: '#f57f17' }, Parquet: { bg: '#f3e5f5', color: '#7b1fa2' }, SQL: { bg: '#bbdefb', color: '#1565c0' } };
  const fmt = FORMAT_COLORS[dataset.format] || { bg: '#f1f5f9', color: '#475569' };

  const columns = [
    { name: 'station_id', type: 'VARCHAR', description: 'Unique weather station identifier' },
    { name: 'latitude', type: 'FLOAT', description: 'Station latitude in decimal degrees' },
    { name: 'longitude', type: 'FLOAT', description: 'Station longitude in decimal degrees' },
    { name: 'timestamp', type: 'TIMESTAMP', description: 'Measurement datetime (UTC)' },
    { name: 'temperature_c', type: 'FLOAT', description: 'Air temperature in Celsius' },
    { name: 'precipitation_mm', type: 'FLOAT', description: 'Precipitation in millimeters' },
  ];

  const previewRows = [
    ['WS-00412', '51.5074', '-0.1278', '2024-01-01 00:00', '8.3', '0.0'],
    ['WS-00412', '51.5074', '-0.1278', '2024-01-01 01:00', '7.9', '0.2'],
    ['WS-00413', '48.8566', '2.3522',  '2024-01-01 00:00', '5.1', '1.4'],
  ];

  const tabs = [
    { id: 'preview', label: 'Data Preview' },
    { id: 'columns', label: `Columns (${columns.length})` },
    { id: 'metadata', label: 'Metadata' },
  ];

  return React.createElement('div', { style: { minHeight: '100vh', background: '#fafafa', paddingBottom: 48 } },
    // Header
    React.createElement('div', { style: { background: '#fff', borderBottom: '1px solid #e2e8f0' } },
      React.createElement('div', { style: { maxWidth: 1100, margin: '0 auto', padding: '28px 24px' } },
        // Breadcrumb
        React.createElement('div', { style: { display: 'flex', alignItems: 'center', gap: 6, marginBottom: 16, fontSize: 12, color: '#94a3b8' } },
          React.createElement('button', { onClick: () => setPage('search'), style: { background: 'none', border: 'none', color: '#1565C0', cursor: 'pointer', fontSize: 12, fontFamily: "'Inter',sans-serif", padding: 0 } }, 'Datasets'),
          React.createElement('span', null, '/'),
          React.createElement('span', null, dataset.author),
          React.createElement('span', null, '/'),
          React.createElement('span', { style: { color: '#475569' } }, dataset.title)
        ),
        React.createElement('div', { style: { display: 'flex', gap: 32, flexWrap: 'wrap' } },
          // Left
          React.createElement('div', { style: { flex: 1, minWidth: 280 } },
            React.createElement('div', { style: { display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12, flexWrap: 'wrap' } },
              React.createElement('span', { style: { fontFamily: "'JetBrains Mono',monospace", fontSize: 10, fontWeight: 500, padding: '2px 8px', borderRadius: 4, background: fmt.bg, color: fmt.color } }, dataset.format),
              React.createElement('span', { style: { fontSize: 11, color: '#94a3b8' } }, 'Updated ' + new Date(dataset.updatedAt).toLocaleDateString()),
              React.createElement('span', { style: { fontSize: 11, background: '#f1f5f9', color: '#64748b', padding: '2px 8px', borderRadius: 9999 } }, 'Public')
            ),
            React.createElement('h1', { style: { fontSize: 26, fontWeight: 700, margin: '0 0 10px', letterSpacing: '-0.02em', color: '#212121' } }, dataset.title),
            React.createElement('p', { style: { fontSize: 14, color: '#64748b', margin: '0 0 14px', lineHeight: 1.6 } }, dataset.description),
            React.createElement('div', { style: { display: 'flex', flexWrap: 'wrap', gap: 6 } },
              dataset.tags.map(t => React.createElement('span', { key: t, style: { fontSize: 11, background: '#f8fafc', border: '1px solid #e2e8f0', color: '#475569', padding: '3px 10px', borderRadius: 9999 } }, '#' + t))
            )
          ),
          // Right: action buttons
          React.createElement('div', { style: { display: 'flex', flexDirection: 'column', gap: 8, minWidth: 180 } },
            React.createElement('button', { style: { background: '#1565C0', color: '#fff', border: 'none', borderRadius: 8, padding: '12px 20px', fontSize: 14, fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 8, justifyContent: 'center', boxShadow: '0 4px 12px rgba(21,101,192,.25)', fontFamily: "'Inter',sans-serif" } },
              React.createElement('svg', { viewBox: '0 0 24 24', width: 15, height: 15, stroke: '#fff', fill: 'none', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' },
                React.createElement('path', { d: 'M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4' }),
                React.createElement('polyline', { points: '7 10 12 15 17 10' }),
                React.createElement('line', { x1: 12, y1: 15, x2: 12, y2: 3 })
              ),
              'Download (' + dataset.size + ')'
            ),
            React.createElement('div', { style: { display: 'flex', gap: 8 } },
              React.createElement('button', { style: { flex: 1, background: '#fff', border: '1px solid #e2e8f0', borderRadius: 6, padding: '8px 12px', fontSize: 12, cursor: 'pointer', fontFamily: "'Inter',sans-serif" } }, '★ ' + dataset.rating),
              React.createElement('button', { style: { flex: 1, background: '#fff', border: '1px solid #e2e8f0', borderRadius: 6, padding: '8px 12px', fontSize: 12, cursor: 'pointer', fontFamily: "'Inter',sans-serif" } }, 'Share')
            )
          )
        )
      )
    ),

    // Body
    React.createElement('div', { style: { maxWidth: 1100, margin: '0 auto', padding: '24px', display: 'grid', gridTemplateColumns: '1fr 280px', gap: 28 } },
      // Main
      React.createElement('div', null,
        // Tab bar
        React.createElement('div', { style: { borderBottom: '1px solid #e2e8f0', display: 'flex', marginBottom: 20 } },
          tabs.map(t => React.createElement('button', {
            key: t.id, onClick: () => setActiveTab(t.id),
            style: { padding: '10px 16px', border: 'none', background: 'none', cursor: 'pointer', fontFamily: "'Inter',sans-serif", fontSize: 13, fontWeight: 500, color: activeTab === t.id ? '#1565C0' : '#64748b', borderBottom: activeTab === t.id ? '2px solid #1565C0' : '2px solid transparent', marginBottom: -1, transition: 'color .15s' }
          }, t.label))
        ),

        // Tab content
        activeTab === 'preview' && React.createElement('div', { style: { overflowX: 'auto', borderRadius: 8, border: '1px solid #e2e8f0' } },
          React.createElement('table', { style: { width: '100%', borderCollapse: 'collapse', fontSize: 12, fontFamily: "'JetBrains Mono',monospace" } },
            React.createElement('thead', null,
              React.createElement('tr', { style: { background: '#f8fafc', borderBottom: '1px solid #e2e8f0' } },
                columns.map(c => React.createElement('th', { key: c.name, style: { padding: '10px 14px', textAlign: 'left', fontSize: 11, fontWeight: 600, color: '#475569', whiteSpace: 'nowrap' } }, c.name))
              )
            ),
            React.createElement('tbody', null,
              previewRows.map((row, i) => React.createElement('tr', { key: i, style: { borderBottom: i < previewRows.length-1 ? '1px solid #e2e8f0' : 'none', background: i % 2 === 0 ? '#fff' : '#fafafa' } },
                row.map((cell, j) => React.createElement('td', { key: j, style: { padding: '9px 14px', color: '#475569' } }, cell))
              ))
            )
          )
        ),

        activeTab === 'columns' && React.createElement('div', { style: { border: '1px solid #e2e8f0', borderRadius: 8, overflow: 'hidden' } },
          columns.map((col, i) => React.createElement('div', { key: col.name, style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 16px', borderBottom: i < columns.length-1 ? '1px solid #e2e8f0' : 'none', background: '#fff' } },
            React.createElement('div', { style: { display: 'flex', alignItems: 'center', gap: 12 } },
              React.createElement('div', { style: { background: '#f1f5f9', borderRadius: 6, padding: '7px', display: 'flex' } },
                React.createElement('svg', { viewBox: '0 0 24 24', width: 14, height: 14, stroke: '#94a3b8', fill: 'none', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' },
                  React.createElement('ellipse', { cx: 12, cy: 5, rx: 9, ry: 3 }),
                  React.createElement('path', { d: 'M3 5v14c0 1.66 4.03 3 9 3s9-1.34 9-3V5' }),
                  React.createElement('path', { d: 'M3 12c0 1.66 4.03 3 9 3s9-1.34 9-3' })
                )
              ),
              React.createElement('div', null,
                React.createElement('div', { style: { fontFamily: "'JetBrains Mono',monospace", fontSize: 12, fontWeight: 500, color: '#212121' } }, col.name),
                React.createElement('div', { style: { fontSize: 12, color: '#94a3b8', marginTop: 1 } }, col.description)
              )
            ),
            React.createElement('span', { style: { fontFamily: "'JetBrains Mono',monospace", fontSize: 11, background: '#f1f5f9', color: '#475569', padding: '3px 8px', borderRadius: 4 } }, col.type)
          ))
        ),

        activeTab === 'metadata' && React.createElement('div', { style: { background: '#fff', border: '1px solid #e2e8f0', borderRadius: 8, padding: 20 } },
          React.createElement('div', { style: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 } },
            [['Source', 'International Data Consortium'], ['License', 'CC BY 4.0'], ['Format', dataset.format], ['Size', dataset.size], ['Rows', '2,847,392'], ['Columns', String(columns.length)]].map(([label, val]) =>
              React.createElement('div', { key: label },
                React.createElement('div', { style: { fontSize: 11, fontWeight: 600, color: '#94a3b8', marginBottom: 4 } }, label),
                React.createElement('div', { style: { fontSize: 13, color: '#475569' } }, val)
              )
            )
          )
        )
      ),

      // Sidebar
      React.createElement('div', { style: { display: 'flex', flexDirection: 'column', gap: 16 } },
        React.createElement('div', { style: { background: '#fff', border: '1px solid #e2e8f0', borderRadius: 8, padding: 18 } },
          React.createElement('div', { style: { fontWeight: 600, fontSize: 13, marginBottom: 14 } }, 'About this dataset'),
          [['Views', dataset.views.toLocaleString()], ['Downloads', dataset.downloads.toLocaleString()], ['Rating', '★ ' + dataset.rating]].map(([label, val], i) =>
            React.createElement('div', { key: label },
              i > 0 && React.createElement('div', { style: { height: 1, background: '#e2e8f0', margin: '10px 0' } }),
              React.createElement('div', { style: { fontSize: 11, color: '#94a3b8', marginBottom: 2 } }, label),
              React.createElement('div', { style: { fontSize: 14, fontWeight: 500, color: '#212121' } }, val)
            )
          ),
          React.createElement('div', { style: { height: 1, background: '#e2e8f0', margin: '10px 0' } }),
          React.createElement('div', { style: { fontSize: 11, color: '#94a3b8', marginBottom: 6 } }, 'Maintainer'),
          React.createElement('div', { style: { display: 'flex', alignItems: 'center', gap: 8 } },
            React.createElement('div', { style: { width: 30, height: 30, borderRadius: 9999, background: '#e3f2fd', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 700, color: '#1565C0' } }, dataset.author.slice(0,2).toUpperCase()),
            React.createElement('span', { style: { fontSize: 12, fontWeight: 500, color: '#212121' } }, dataset.author)
          )
        ),
        React.createElement('div', { style: { background: '#e3f2fd', border: '1px solid #bbdefb', borderRadius: 8, padding: 16 } },
          React.createElement('div', { style: { fontWeight: 600, fontSize: 13, color: '#1565C0', marginBottom: 6 } }, 'API Access'),
          React.createElement('div', { style: { fontSize: 12, color: '#1976D2', marginBottom: 10, lineHeight: 1.5 } }, 'Access this dataset programmatically via our REST API.'),
          React.createElement('div', { style: { background: '#fff', border: '1px solid #bbdefb', borderRadius: 4, padding: '8px 10px', fontFamily: "'JetBrains Mono',monospace", fontSize: 11, color: '#475569', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' } }, 'GET /api/v1/datasets/' + dataset.id)
        )
      )
    )
  );
}

Object.assign(window, { DatasetDetailPage });
