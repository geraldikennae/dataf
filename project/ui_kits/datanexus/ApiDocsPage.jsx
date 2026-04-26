// DataNexus — API Docs Page
// Exports: ApiDocsPage

function ApiDocsPage({ setPage }) {
  const [activeSection, setActiveSection] = React.useState('introduction');
  const [copied, setCopied] = React.useState(null);

  const copy = (key, text) => {
    try { navigator.clipboard.writeText(text); } catch {}
    setCopied(key);
    setTimeout(() => setCopied(null), 2000);
  };

  const CodeBlock = ({ code, title, id }) =>
    React.createElement('div', { style: { borderRadius: 8, border: '1px solid #1e293b', background: '#0f172a', overflow: 'hidden', marginTop: 12 } },
      React.createElement('div', { style: { background: '#1e293b', padding: '8px 14px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #334155' } },
        React.createElement('div', { style: { display: 'flex', alignItems: 'center', gap: 7, fontSize: 11, color: '#94a3b8' } },
          React.createElement('svg', { viewBox: '0 0 24 24', width: 12, height: 12, stroke: '#94a3b8', fill: 'none', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' },
            React.createElement('polyline', { points: '4 17 10 11 4 5' }),
            React.createElement('line', { x1: 12, y1: 19, x2: 20, y2: 19 })
          ),
          title && React.createElement('span', null, title)
        ),
        React.createElement('button', {
          onClick: () => copy(id || title, code),
          style: { background: 'none', border: 'none', cursor: 'pointer', color: copied === (id || title) ? '#4ade80' : '#64748b', display: 'flex', alignItems: 'center', gap: 4, fontSize: 11 }
        },
          copied === (id || title)
            ? React.createElement('svg', { viewBox: '0 0 24 24', width: 12, height: 12, stroke: '#4ade80', fill: 'none', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' }, React.createElement('polyline', { points: '20 6 9 17 4 12' }))
            : React.createElement('svg', { viewBox: '0 0 24 24', width: 12, height: 12, stroke: '#64748b', fill: 'none', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' }, React.createElement('rect', { x: 9, y: 9, width: 13, height: 13, rx: 2, ry: 2 }), React.createElement('path', { d: 'M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1' })),
          copied === (id || title) ? 'Copied!' : 'Copy'
        )
      ),
      React.createElement('div', { style: { padding: '14px 16px', overflowX: 'auto' } },
        React.createElement('pre', { style: { margin: 0, fontSize: 12, fontFamily: "'JetBrains Mono',monospace", color: '#e2e8f0', lineHeight: 1.7 } },
          React.createElement('code', null, code)
        )
      )
    );

  const Endpoint = ({ method, path, desc, response, params }) => {
    const methodColors = { GET: '#3b82f6', POST: '#22c55e', DELETE: '#ef4444', PUT: '#f59e0b' };
    return React.createElement('div', { style: { border: '1px solid #e2e8f0', borderRadius: 8, overflow: 'hidden', marginBottom: 20 } },
      React.createElement('div', { style: { background: '#f8fafc', padding: '14px 16px', borderBottom: '1px solid #e2e8f0', display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' } },
        React.createElement('span', { style: { background: methodColors[method] || '#64748b', color: '#fff', fontSize: 11, fontWeight: 700, padding: '2px 8px', borderRadius: 4, fontFamily: "'JetBrains Mono',monospace" } }, method),
        React.createElement('code', { style: { fontSize: 13, fontFamily: "'JetBrains Mono',monospace", fontWeight: 500, color: '#212121' } }, path),
        React.createElement('span', { style: { fontSize: 12, color: '#94a3b8', marginLeft: 'auto' } }, desc)
      ),
      React.createElement('div', { style: { padding: '14px 16px' } },
        params && React.createElement('div', { style: { marginBottom: 12 } },
          React.createElement('div', { style: { fontSize: 11, fontWeight: 600, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '.05em', marginBottom: 8 } }, 'Parameters'),
          React.createElement('table', { style: { width: '100%', fontSize: 12, borderCollapse: 'collapse' } },
            React.createElement('thead', null,
              React.createElement('tr', { style: { background: '#f8fafc' } },
                ['Name', 'Type', 'Description'].map(h => React.createElement('th', { key: h, style: { padding: '6px 10px', textAlign: 'left', color: '#64748b', fontWeight: 600, borderBottom: '1px solid #e2e8f0' } }, h))
              )
            ),
            React.createElement('tbody', null,
              params.map((p, i) => React.createElement('tr', { key: i, style: { borderBottom: '1px solid #e2e8f0' } },
                React.createElement('td', { style: { padding: '6px 10px', fontFamily: "'JetBrains Mono',monospace", color: '#212121' } }, p.name),
                React.createElement('td', { style: { padding: '6px 10px', fontFamily: "'JetBrains Mono',monospace", color: '#7B1FA2' } }, p.type),
                React.createElement('td', { style: { padding: '6px 10px', color: '#64748b' } }, p.desc)
              ))
            )
          )
        ),
        response && React.createElement(CodeBlock, { code: response, title: 'Response', id: path })
      )
    );
  };

  const navItems = [
    { id: 'introduction', label: 'Introduction', group: 'Getting Started' },
    { id: 'authentication', label: 'Authentication', group: 'Getting Started' },
    { id: 'rate-limits', label: 'Rate Limits', group: 'Getting Started' },
    { id: 'errors', label: 'Errors', group: 'Getting Started' },
    { id: 'datasets', label: 'Datasets', group: 'Resources' },
    { id: 'users', label: 'Users', group: 'Resources' },
    { id: 'downloads', label: 'Downloads', group: 'Resources' },
  ];

  const groups = [...new Set(navItems.map(n => n.group))];

  return React.createElement('div', { style: { maxWidth: 1080, margin: '0 auto', padding: '32px 24px', display: 'grid', gridTemplateColumns: '200px 1fr', gap: 40 } },
    // Sidebar nav
    React.createElement('aside', { style: { position: 'sticky', top: 80, alignSelf: 'flex-start' } },
      groups.map(g => React.createElement('div', { key: g, style: { marginBottom: 20 } },
        React.createElement('div', { style: { fontSize: 11, fontWeight: 700, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '.06em', marginBottom: 6, padding: '0 10px' } }, g),
        navItems.filter(n => n.group === g).map(n =>
          React.createElement('button', {
            key: n.id, onClick: () => setActiveSection(n.id),
            style: { display: 'block', width: '100%', textAlign: 'left', padding: '7px 10px', borderRadius: 6, border: 'none', background: activeSection === n.id ? '#e3f2fd' : 'transparent', color: activeSection === n.id ? '#1565C0' : '#475569', fontSize: 13, fontWeight: activeSection === n.id ? 600 : 400, cursor: 'pointer', fontFamily: "'Inter',sans-serif', marginBottom: 2" }
          }, n.label)
        )
      ))
    ),

    // Main content
    React.createElement('div', null,
      React.createElement('h1', { style: { fontSize: 32, fontWeight: 800, margin: '0 0 10px', letterSpacing: '-0.02em' } }, 'API Documentation'),
      React.createElement('p', { style: { fontSize: 15, color: '#64748b', margin: '0 0 36px', lineHeight: 1.6 } }, 'Integrate DataNexus datasets directly into your applications with our REST API.'),

      // Introduction
      React.createElement('section', { style: { marginBottom: 40 } },
        React.createElement('h2', { style: { fontSize: 20, fontWeight: 700, margin: '0 0 12px' } }, 'Introduction'),
        React.createElement('p', { style: { fontSize: 14, color: '#64748b', lineHeight: 1.7, margin: '0 0 14px' } },
          'The DataNexus API is organized around REST. Our API has predictable resource-oriented URLs, returns JSON-encoded responses, and uses standard HTTP response codes, authentication, and verbs.'
        ),
        React.createElement('div', { style: { background: '#fff', border: '1px solid #e2e8f0', borderRadius: 8, padding: '14px 16px' } },
          React.createElement('div', { style: { fontSize: 11, fontWeight: 600, color: '#94a3b8', marginBottom: 6 } }, 'Base URL'),
          React.createElement('code', { style: { fontFamily: "'JetBrains Mono',monospace", fontSize: 13, color: '#212121', background: '#f1f5f9', padding: '4px 8px', borderRadius: 4 } }, 'https://api.datanexus.com/v1')
        )
      ),

      // Auth
      React.createElement('section', { style: { marginBottom: 40 } },
        React.createElement('h2', { style: { fontSize: 20, fontWeight: 700, margin: '0 0 12px' } }, 'Authentication'),
        React.createElement('p', { style: { fontSize: 14, color: '#64748b', lineHeight: 1.7, margin: '0 0 10px' } },
          'Authenticate your API requests using your API key. You can manage your API keys in your account settings.'
        ),
        React.createElement(CodeBlock, {
          code: 'curl https://api.datanexus.com/v1/datasets \\\n  -H "Authorization: Bearer YOUR_API_KEY"',
          title: 'Authorization Header', id: 'auth'
        })
      ),

      // Endpoints
      React.createElement('section', { style: { marginBottom: 40 } },
        React.createElement('h2', { style: { fontSize: 20, fontWeight: 700, margin: '0 0 16px' } }, 'Endpoints'),
        React.createElement(Endpoint, {
          method: 'GET', path: '/datasets', desc: 'List all datasets',
          params: [
            { name: 'limit', type: 'integer', desc: 'Number of results (max 100, default 20)' },
            { name: 'offset', type: 'integer', desc: 'Pagination offset' },
            { name: 'format', type: 'string', desc: 'Filter by format: csv, json, parquet' },
          ],
          response: `{\n  "data": [\n    {\n      "id": "1",\n      "title": "Global Climate Change Data",\n      "format": "CSV",\n      "size": "4.2 GB",\n      "url": "https://api.datanexus.com/v1/datasets/1"\n    }\n  ],\n  "total": 50432,\n  "has_more": true\n}`
        }),
        React.createElement(Endpoint, {
          method: 'GET', path: '/datasets/:id', desc: 'Retrieve a dataset',
          params: [{ name: 'id', type: 'string', desc: 'Dataset ID' }],
          response: `{\n  "id": "1",\n  "title": "Global Climate Change Data",\n  "author": "NASA Earth Data",\n  "format": "CSV",\n  "size": "4.2 GB",\n  "license": "CC BY 4.0",\n  "downloads": 24831,\n  "views": 89204\n}`
        }),
        React.createElement(Endpoint, {
          method: 'POST', path: '/datasets/:id/download', desc: 'Record a download',
          params: [{ name: 'id', type: 'string', desc: 'Dataset ID' }],
          response: `{\n  "download_url": "https://cdn.datanexus.com/datasets/1/data.zip",\n  "expires_at": "2025-01-12T14:00:00Z"\n}`
        }),
        React.createElement(Endpoint, {
          method: 'GET', path: '/users/me', desc: 'Get current user',
          response: `{\n  "id": "u_8xkq2",\n  "username": "will_cukierski",\n  "email": "will@datanexus.com",\n  "tier": "Pro",\n  "api_calls_remaining": 9824\n}`
        })
      ),

      // Rate limits
      React.createElement('section', { style: { marginBottom: 40 } },
        React.createElement('h2', { style: { fontSize: 20, fontWeight: 700, margin: '0 0 12px' } }, 'Rate Limits'),
        React.createElement('div', { style: { border: '1px solid #e2e8f0', borderRadius: 8, overflow: 'hidden' } },
          React.createElement('table', { style: { width: '100%', fontSize: 13, borderCollapse: 'collapse' } },
            React.createElement('thead', null,
              React.createElement('tr', { style: { background: '#f8fafc', borderBottom: '1px solid #e2e8f0' } },
                ['Plan', 'Requests / min', 'Requests / day'].map(h => React.createElement('th', { key: h, style: { padding: '10px 14px', textAlign: 'left', fontWeight: 600, color: '#64748b', fontSize: 12 } }, h))
              )
            ),
            React.createElement('tbody', null,
              [['Free', '10', '1,000'], ['Pro', '60', '10,000'], ['Enterprise', '600', 'Unlimited']].map(([plan, rpm, rpd], i) =>
                React.createElement('tr', { key: plan, style: { borderBottom: i < 2 ? '1px solid #e2e8f0' : 'none' } },
                  React.createElement('td', { style: { padding: '10px 14px', fontWeight: 500 } }, plan),
                  React.createElement('td', { style: { padding: '10px 14px', color: '#475569' } }, rpm),
                  React.createElement('td', { style: { padding: '10px 14px', color: '#475569' } }, rpd)
                )
              )
            )
          )
        )
      )
    )
  );
}

Object.assign(window, { ApiDocsPage });
