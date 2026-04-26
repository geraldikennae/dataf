// DataNexus — Web Crawler Page
// Exports: CrawlerPage

function CrawlerPage({ setPage }) {
  const [url, setUrl] = React.useState('');
  const [crawling, setCrawling] = React.useState(false);
  const [progress, setProgress] = React.useState(0);
  const [logs, setLogs] = React.useState([]);
  const [result, setResult] = React.useState(null);
  const [depth, setDepth] = React.useState(2);
  const [followLinks, setFollowLinks] = React.useState(true);
  const [execJs, setExecJs] = React.useState(false);
  const [respectRobots, setRespectRobots] = React.useState(true);
  const logsRef = React.useRef(null);

  React.useEffect(() => {
    if (logsRef.current) logsRef.current.scrollTop = logsRef.current.scrollHeight;
  }, [logs]);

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
  ];

  const startCrawl = () => {
    if (!url.trim()) return;
    setCrawling(true); setResult(null); setProgress(0);
    const ts = () => new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    setLogs([`[${ts()}] Initializing crawler for target: ${url}`, `[${ts()}] Checking robots.txt policy...`]);
    let i = 0;
    const iv = setInterval(() => {
      if (i >= STEPS.length) { clearInterval(iv); setCrawling(false); setResult(true); return; }
      const s = STEPS[i];
      setProgress(s.p);
      setLogs(prev => [...prev, `[${ts()}] ${s.msg}`]);
      i++;
    }, 820);
  };

  const Toggle = ({ checked, onChange, id }) =>
    React.createElement('div', {
      onClick: () => onChange(!checked),
      style: { width: 36, height: 20, borderRadius: 10, background: checked ? '#1565C0' : '#e2e8f0', position: 'relative', cursor: 'pointer', transition: 'background .2s', flexShrink: 0 }
    },
      React.createElement('div', { style: { position: 'absolute', top: 2, left: checked ? 18 : 2, width: 16, height: 16, borderRadius: 8, background: '#fff', boxShadow: '0 1px 3px rgba(0,0,0,.2)', transition: 'left .2s' } })
    );

  return React.createElement('div', { style: { maxWidth: 1080, margin: '0 auto', padding: '32px 24px' } },
    // Header
    React.createElement('div', { style: { display: 'flex', alignItems: 'center', gap: 14, marginBottom: 8 } },
      React.createElement('div', { style: { background: '#e3f2fd', borderRadius: 10, padding: 10, display: 'flex' } },
        React.createElement('svg', { viewBox: '0 0 24 24', width: 22, height: 22, stroke: '#1565C0', fill: 'none', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' },
          React.createElement('circle', { cx: 12, cy: 12, r: 10 }),
          React.createElement('line', { x1: 2, y1: 12, x2: 22, y2: 12 }),
          React.createElement('path', { d: 'M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z' })
        )
      ),
      React.createElement('h1', { style: { fontSize: 26, fontWeight: 700, margin: 0, minWidth: 0, flex: 1 } }, 'Web Crawler & Data Extractor')
    ),
    React.createElement('p', { style: { fontSize: 14, color: '#64748b', marginBottom: 28, maxWidth: 560 } },
      'Point the crawler at any website to automatically detect, extract, and structure tabular data into usable datasets.'
    ),

    React.createElement('div', { style: { display: 'grid', gridTemplateColumns: '1fr 300px', gap: 24 } },
      // Left column
      React.createElement('div', { style: { display: 'flex', flexDirection: 'column', gap: 20 } },
        // Config card
        React.createElement('div', { style: { background: '#fff', border: '1px solid #e2e8f0', borderRadius: 10, padding: 22 } },
          React.createElement('div', { style: { fontWeight: 600, fontSize: 14, marginBottom: 3 } }, 'Target Configuration'),
          React.createElement('div', { style: { fontSize: 12, color: '#94a3b8', marginBottom: 18 } }, 'Configure the crawler scope and target parameters.'),

          // URL row
          React.createElement('div', { style: { marginBottom: 20 } },
            React.createElement('label', { style: { display: 'block', fontSize: 12, fontWeight: 500, marginBottom: 6 } }, 'Target URL'),
            React.createElement('div', { style: { display: 'flex', gap: 8 } },
              React.createElement('input', {
                value: url, onChange: e => setUrl(e.target.value), disabled: crawling,
                placeholder: 'https://example.com/data-page',
                style: { flex: 1, padding: '9px 12px', border: '1px solid #e2e8f0', borderRadius: 6, fontSize: 13, fontFamily: "'Inter',sans-serif", outline: 'none', opacity: crawling ? .6 : 1 }
              }),
              React.createElement('button', {
                onClick: startCrawl, disabled: crawling || !url.trim(),
                style: { background: crawling ? '#64748b' : '#1565C0', color: '#fff', border: 'none', borderRadius: 6, padding: '9px 20px', fontSize: 13, fontWeight: 500, cursor: crawling || !url.trim() ? 'not-allowed' : 'pointer', fontFamily: "'Inter',sans-serif", display: 'flex', alignItems: 'center', gap: 6, whiteSpace: 'nowrap', opacity: !url.trim() && !crawling ? .5 : 1 }
              },
                crawling
                  ? React.createElement(React.Fragment, null, React.createElement('svg', { viewBox: '0 0 24 24', width: 13, height: 13, stroke: '#fff', fill: 'none', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round', style: { animation: 'spin 1s linear infinite' } }, React.createElement('rect', { x: 6, y: 4, width: 4, height: 16 }), React.createElement('rect', { x: 14, y: 4, width: 4, height: 16 })), ' Stop')
                  : React.createElement(React.Fragment, null, React.createElement('svg', { viewBox: '0 0 24 24', width: 13, height: 13, stroke: '#fff', fill: 'none', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' }, React.createElement('polygon', { points: '5 3 19 12 5 21 5 3' })), ' Start')
              )
            )
          ),

          // Sliders
          React.createElement('div', { style: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 20 } },
            React.createElement('div', null,
              React.createElement('div', { style: { display: 'flex', justifyContent: 'space-between', marginBottom: 8 } },
                React.createElement('label', { style: { fontSize: 12, fontWeight: 500 } }, 'Crawl Depth'),
                React.createElement('span', { style: { fontSize: 12, color: '#94a3b8' } }, depth + ' Levels')
              ),
              React.createElement('input', { type: 'range', min: 1, max: 5, value: depth, onChange: e => setDepth(+e.target.value), disabled: crawling, style: { width: '100%', accentColor: '#1565C0' } })
            ),
            React.createElement('div', null,
              React.createElement('div', { style: { display: 'flex', justifyContent: 'space-between', marginBottom: 8 } },
                React.createElement('label', { style: { fontSize: 12, fontWeight: 500 } }, 'Request Rate'),
                React.createElement('span', { style: { fontSize: 12, color: '#94a3b8' } }, 'Moderate')
              ),
              React.createElement('input', { type: 'range', min: 10, max: 100, defaultValue: 50, disabled: crawling, style: { width: '100%', accentColor: '#1565C0' } })
            )
          ),

          // Toggles
          React.createElement('div', { style: { display: 'flex', flexWrap: 'wrap', gap: 20 } },
            [
              { label: 'Follow internal links', val: followLinks, set: setFollowLinks },
              { label: 'Execute JavaScript', val: execJs, set: setExecJs },
              { label: 'Respect robots.txt', val: respectRobots, set: setRespectRobots },
            ].map(({ label, val, set }) =>
              React.createElement('div', { key: label, style: { display: 'flex', alignItems: 'center', gap: 8 } },
                React.createElement(Toggle, { checked: val, onChange: set }),
                React.createElement('span', { style: { fontSize: 13, color: '#475569' } }, label)
              )
            )
          )
        ),

        // Terminal console
        React.createElement('div', { style: { background: '#0f172a', border: '1px solid #1e293b', borderRadius: 10, overflow: 'hidden' } },
          React.createElement('div', { style: { background: '#1e293b', padding: '10px 16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid #334155' } },
            React.createElement('div', { style: { display: 'flex', alignItems: 'center', gap: 8, fontSize: 12, color: '#94a3b8' } },
              React.createElement('svg', { viewBox: '0 0 24 24', width: 13, height: 13, stroke: '#94a3b8', fill: 'none', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' },
                React.createElement('polyline', { points: '4 17 10 11 4 5' }),
                React.createElement('line', { x1: 12, y1: 19, x2: 20, y2: 19 })
              ),
              'Crawler Output'
            ),
            React.createElement('div', { style: { display: 'flex', alignItems: 'center', gap: 8, fontSize: 11, color: '#64748b' } },
              crawling && React.createElement('span', { style: { color: '#4ade80' } }, '● Live'),
              React.createElement('span', null, 'v2.4.1')
            )
          ),
          React.createElement('div', { ref: logsRef, style: { height: 220, overflowY: 'auto', padding: '14px 16px' } },
            logs.length === 0
              ? React.createElement('div', { style: { fontSize: 12, color: '#475569', fontFamily: "'JetBrains Mono',monospace", fontStyle: 'italic' } }, 'Ready to start...')
              : logs.map((l, i) => React.createElement('div', { key: i, style: { fontSize: 12, color: '#94a3b8', fontFamily: "'JetBrains Mono',monospace", lineHeight: 1.7 } },
                  React.createElement('span', { style: { color: '#334155', marginRight: 8 } }, '>'),
                  l
                ))
          ),
          crawling && React.createElement('div', { style: { padding: '10px 16px', borderTop: '1px solid #1e293b' } },
            React.createElement('div', { style: { display: 'flex', justifyContent: 'space-between', fontSize: 11, color: '#64748b', marginBottom: 6 } },
              React.createElement('span', null, 'Progress'),
              React.createElement('span', null, progress + '%')
            ),
            React.createElement('div', { style: { height: 4, background: '#1e293b', borderRadius: 2, overflow: 'hidden' } },
              React.createElement('div', { style: { height: '100%', width: progress + '%', background: '#4ade80', borderRadius: 2, transition: 'width .4s' } })
            )
          )
        )
      ),

      // Right: results
      React.createElement('div', { style: { background: '#fff', border: '1px solid #e2e8f0', borderRadius: 10, padding: 20, display: 'flex', flexDirection: 'column', gap: 16 } },
        React.createElement('div', { style: { fontWeight: 600, fontSize: 13, display: 'flex', alignItems: 'center', gap: 8 } },
          React.createElement('svg', { viewBox: '0 0 24 24', width: 15, height: 15, stroke: '#475569', fill: 'none', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' },
            React.createElement('ellipse', { cx: 12, cy: 5, rx: 9, ry: 3 }),
            React.createElement('path', { d: 'M3 5v14c0 1.66 4.03 3 9 3s9-1.34 9-3V5' }),
            React.createElement('path', { d: 'M3 12c0 1.66 4.03 3 9 3s9-1.34 9-3' })
          ),
          'Discovery Results'
        ),

        !result && !crawling && React.createElement('div', { style: { flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', border: '2px dashed #e2e8f0', borderRadius: 8, padding: '40px 20px', textAlign: 'center', color: '#94a3b8', minHeight: 240 } },
          React.createElement('svg', { viewBox: '0 0 24 24', width: 32, height: 32, stroke: '#cbd5e1', fill: 'none', strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round', style: { marginBottom: 12 } },
            React.createElement('circle', { cx: 11, cy: 11, r: 8 }),
            React.createElement('line', { x1: 21, y1: 21, x2: 16.65, y2: 16.65 })
          ),
          React.createElement('div', { style: { fontSize: 13 } }, 'No data extracted yet'),
          React.createElement('div', { style: { fontSize: 11, marginTop: 4 } }, 'Start a crawl to see results')
        ),

        crawling && !result && React.createElement('div', { style: { flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', border: '2px dashed #e2e8f0', borderRadius: 8, padding: '40px 20px', textAlign: 'center', color: '#94a3b8', minHeight: 240 } },
          React.createElement('svg', { viewBox: '0 0 24 24', width: 32, height: 32, stroke: '#1565C0', fill: 'none', strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round', style: { marginBottom: 12, animation: 'spin 1.5s linear infinite' } },
            React.createElement('path', { d: 'M21 12a9 9 0 11-6.219-8.56' })
          ),
          React.createElement('div', { style: { fontSize: 13 } }, 'Processing...'),
          React.createElement('div', { style: { fontSize: 11, marginTop: 4 } }, 'Analyzing target structure')
        ),

        result && React.createElement('div', { style: { display: 'flex', flexDirection: 'column', gap: 12 } },
          React.createElement('div', { style: { display: 'flex', alignItems: 'center', gap: 8, background: '#dcfce7', borderRadius: 6, padding: '10px 12px', fontSize: 12, fontWeight: 500, color: '#166534' } },
            React.createElement('svg', { viewBox: '0 0 24 24', width: 14, height: 14, stroke: '#16a34a', fill: 'none', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' },
              React.createElement('polyline', { points: '20 6 9 17 4 12' })
            ),
            'Successfully extracted 1 dataset'
          ),
          React.createElement('div', { style: { border: '1px solid #e2e8f0', borderRadius: 8, overflow: 'hidden' } },
            React.createElement('div', { style: { padding: '14px 14px 10px' } },
              React.createElement('div', { style: { display: 'flex', justifyContent: 'space-between', marginBottom: 8 } },
                React.createElement('span', { style: { fontFamily: "'JetBrains Mono',monospace", fontSize: 10, fontWeight: 500, padding: '2px 7px', borderRadius: 4, background: '#fff9c4', color: '#f57f17' } }, 'JSON'),
                React.createElement('span', { style: { fontSize: 10, color: '#94a3b8' } }, 'Just now')
              ),
              React.createElement('div', { style: { fontWeight: 600, fontSize: 13, color: '#212121', marginBottom: 4 } }, 'Global Energy Consumption Statistics 2024'),
              React.createElement('div', { style: { fontSize: 11, color: '#64748b', marginBottom: 10, lineHeight: 1.5 } }, 'Extracted energy usage data across 150 countries with quarterly projections.'),
              React.createElement('div', { style: { display: 'flex', gap: 6 } },
                React.createElement('span', { style: { fontSize: 10, background: '#f1f5f9', color: '#64748b', padding: '2px 8px', borderRadius: 4 } }, '4 Cols'),
                React.createElement('span', { style: { fontSize: 10, background: '#f1f5f9', color: '#64748b', padding: '2px 8px', borderRadius: 4 } }, '125 MB')
              )
            )
          ),
          React.createElement('button', { style: { width: '100%', background: '#1565C0', color: '#fff', border: 'none', borderRadius: 6, padding: '10px', fontSize: 13, fontWeight: 500, cursor: 'pointer', fontFamily: "'Inter',sans-serif" } }, 'View Details'),
          React.createElement('button', { onClick: () => { setResult(null); setLogs([]); setProgress(0); }, style: { width: '100%', background: '#fff', color: '#475569', border: '1px solid #e2e8f0', borderRadius: 6, padding: '10px', fontSize: 13, fontWeight: 500, cursor: 'pointer', fontFamily: "'Inter',sans-serif" } }, '↺ Crawl Again')
        )
      )
    ),
    React.createElement('style', null, '@keyframes spin { to { transform: rotate(360deg); } }')
  );
}

Object.assign(window, { CrawlerPage });
