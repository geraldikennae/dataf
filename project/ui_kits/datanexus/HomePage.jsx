// DataNexus — Home Page
// Exports: HomePage

function HomePage({ setPage }) {
  const [query, setQuery] = React.useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) setPage('search');
  };

  const stats = [
    { icon: 'Globe', label: 'Datasets Available', value: '50,000+', color: '#1565C0', bg: '#e3f2fd' },
    { icon: 'TrendingUp', label: 'Updates & Refreshes', value: 'Daily', color: '#2E7D32', bg: '#c8e6c9' },
    { icon: 'Shield', label: 'Trusted Sources', value: 'Verified', color: '#7B1FA2', bg: '#f3e5f5' },
  ];

  return React.createElement('div', { style: { display: 'flex', flexDirection: 'column', minHeight: '100vh' } },
    // Hero
    React.createElement('section', {
      style: { position: 'relative', background: '#0f172a', color: '#fff', padding: '80px 24px', overflow: 'hidden', minHeight: 320, display: 'flex', alignItems: 'center' }
    },
      React.createElement('img', {
        src: '../../assets/hero-bg.png',
        alt: '',
        style: { position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.4 }
      }),
      React.createElement('div', { style: { position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(15,23,42,.6), rgba(15,23,42,.9))' } }),
      React.createElement('div', { style: { position: 'relative', zIndex: 1, maxWidth: 640, margin: '0 auto', textAlign: 'center', width: '100%' } },
        React.createElement('h1', { style: { fontSize: 'clamp(28px,5vw,52px)', fontWeight: 800, letterSpacing: '-0.025em', margin: '0 0 14px', lineHeight: 1.1 } }, "Discover the World's Data"),
        React.createElement('p', { style: { fontSize: 16, color: 'rgba(255,255,255,.75)', margin: '0 0 28px', lineHeight: 1.6 } }, 'The comprehensive platform for finding, sharing, and collaborating on datasets from global sources.'),
        React.createElement('form', { onSubmit: handleSearch, style: { display: 'flex', alignItems: 'center', background: 'rgba(255,255,255,.1)', border: '1px solid rgba(255,255,255,.2)', borderRadius: 9999, padding: '6px 6px 6px 44px', position: 'relative', backdropFilter: 'blur(4px)' } },
          React.createElement('svg', { viewBox: '0 0 24 24', width: 16, height: 16, stroke: 'rgba(255,255,255,.5)', fill: 'none', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round', style: { position: 'absolute', left: 16 } },
            React.createElement('circle', { cx: 11, cy: 11, r: 8 }),
            React.createElement('line', { x1: 21, y1: 21, x2: 16.65, y2: 16.65 })
          ),
          React.createElement('input', {
            value: query, onChange: e => setQuery(e.target.value),
            placeholder: 'Search for datasets, topics, or publishers...',
            style: { flex: 1, background: 'none', border: 'none', outline: 'none', color: '#fff', fontSize: 14, fontFamily: "'Inter',sans-serif" }
          }),
          React.createElement('button', { type: 'submit', style: { background: '#1565C0', color: '#fff', border: 'none', borderRadius: 9999, padding: '8px 20px', fontSize: 13, fontWeight: 500, cursor: 'pointer', whiteSpace: 'nowrap' } }, 'Search')
        ),
        React.createElement('div', { style: { marginTop: 12, fontSize: 12, color: 'rgba(255,255,255,.5)', display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap' } },
          React.createElement('span', null, 'Popular:'),
          ['Climate', 'Finance', 'Healthcare'].map(t =>
            React.createElement('button', { key: t, onClick: () => setPage('search'), style: { background: 'none', border: 'none', color: 'rgba(255,255,255,.65)', cursor: 'pointer', textDecoration: 'underline', textDecorationStyle: 'dotted', fontSize: 12, fontFamily: "'Inter',sans-serif" } }, t)
          )
        )
      )
    ),

    // Stats bar
    React.createElement('section', { style: { background: '#fff', borderBottom: '1px solid #e2e8f0', padding: '32px 24px' } },
      React.createElement('div', { style: { display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 24, maxWidth: 800, margin: '0 auto', textAlign: 'center' } },
        stats.map(s => React.createElement('div', { key: s.label, style: { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 } },
          React.createElement('div', { style: { background: s.bg, borderRadius: 9999, padding: 10, display: 'flex' } },
            React.createElement('svg', { viewBox: '0 0 24 24', width: 22, height: 22, stroke: s.color, fill: 'none', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' },
              s.icon === 'Globe' ? React.createElement('circle', { cx: 12, cy: 12, r: 10 }) : null,
              s.icon === 'Globe' ? React.createElement('line', { x1: 2, y1: 12, x2: 22, y2: 12 }) : null,
              s.icon === 'Globe' ? React.createElement('path', { d: 'M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z' }) : null,
              s.icon === 'TrendingUp' ? React.createElement('polyline', { points: '23 6 13.5 15.5 8.5 10.5 1 18' }) : null,
              s.icon === 'TrendingUp' ? React.createElement('polyline', { points: '17 6 23 6 23 12' }) : null,
              s.icon === 'Shield' ? React.createElement('path', { d: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z' }) : null
            )
          ),
          React.createElement('div', { style: { fontSize: 22, fontWeight: 700, color: '#212121' } }, s.value),
          React.createElement('div', { style: { fontSize: 13, color: '#64748b' } }, s.label)
        ))
      )
    ),

    // Trending datasets
    React.createElement('section', { style: { background: '#f8fafc', flex: 1, padding: '48px 24px' } },
      React.createElement('div', { style: { maxWidth: 1100, margin: '0 auto' } },
        React.createElement('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 24 } },
          React.createElement('div', null,
            React.createElement('h2', { style: { fontSize: 22, fontWeight: 700, margin: '0 0 4px' } }, 'Trending Datasets'),
            React.createElement('p', { style: { fontSize: 13, color: '#64748b', margin: 0 } }, 'Curated high-quality datasets gaining popularity this week.')
          ),
          React.createElement('button', { onClick: () => setPage('search'), style: { display: 'flex', alignItems: 'center', gap: 6, background: '#fff', border: '1px solid #e2e8f0', borderRadius: 6, padding: '7px 14px', fontSize: 13, fontWeight: 500, cursor: 'pointer', fontFamily: "'Inter',sans-serif" } }, 'View All →')
        ),
        React.createElement('div', { style: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(300px,1fr))', gap: 20 } },
          MOCK_DATASETS.slice(0, 3).map(ds =>
            React.createElement(DatasetCard, { key: ds.id, dataset: ds, onClick: () => setPage('dataset-' + ds.id) })
          )
        )
      )
    )
  );
}

Object.assign(window, { HomePage });
