// DataNexus — Navbar Component
// Exports: Navbar
// Usage: window.Navbar (set via Object.assign)

const { useState } = React;

function Navbar({ page, setPage }) {
  const [searchVal, setSearchVal] = useState('');

  const navItems = [
    { id: 'competitions', label: 'Competitions' },
    { id: 'search',       label: 'Datasets'     },
    { id: 'models',       label: 'Models'       },
    { id: 'notebooks',    label: 'Code'         },
    { id: 'discussions',  label: 'Discuss'      },
    { id: 'crawler',      label: 'Crawler'      },
    { id: 'api-docs',     label: 'API'          },
  ];

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchVal.trim()) setPage('search');
  };

  return React.createElement('nav', {
    style: {
      position: 'sticky', top: 0, zIndex: 50,
      background: 'rgba(250,250,250,0.96)',
      borderBottom: '1px solid #e2e8f0',
      backdropFilter: 'blur(8px)',
      fontFamily: "'Inter', sans-serif",
    }
  },
    React.createElement('div', {
      style: { display: 'flex', alignItems: 'center', height: 56, padding: '0 20px', gap: 4, maxWidth: 1200, margin: '0 auto' }
    },
      // Logo
      React.createElement('button', {
        onClick: () => setPage('home'),
        style: { display: 'flex', alignItems: 'center', gap: 6, marginRight: 14, background: 'none', border: 'none', cursor: 'pointer', padding: 0 }
      },
        React.createElement('div', {
          style: { background: '#1565C0', borderRadius: 7, padding: '5px', display: 'flex', alignItems: 'center', justifyContent: 'center' }
        },
          React.createElement('svg', { viewBox: '0 0 24 24', width: 17, height: 17, stroke: '#fff', fill: 'none', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' },
            React.createElement('ellipse', { cx: 12, cy: 5, rx: 9, ry: 3 }),
            React.createElement('path', { d: 'M3 5v14c0 1.66 4.03 3 9 3s9-1.34 9-3V5' }),
            React.createElement('path', { d: 'M3 12c0 1.66 4.03 3 9 3s9-1.34 9-3' })
          )
        ),
        React.createElement('span', { style: { fontWeight: 700, fontSize: 16, color: '#212121', letterSpacing: '-0.01em' } }, 'DataNexus')
      ),

      // Search (hidden on home)
      page !== 'home' && React.createElement('form', {
        onSubmit: handleSearch,
        style: { position: 'relative', flex: '0 0 auto', width: 200, marginRight: 8 }
      },
        React.createElement('svg', { viewBox: '0 0 24 24', width: 13, height: 13, stroke: '#94a3b8', fill: 'none', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round', style: { position: 'absolute', left: 9, top: '50%', transform: 'translateY(-50%)' } },
          React.createElement('circle', { cx: 11, cy: 11, r: 8 }),
          React.createElement('line', { x1: 21, y1: 21, x2: 16.65, y2: 16.65 })
        ),
        React.createElement('input', {
          value: searchVal,
          onChange: e => setSearchVal(e.target.value),
          placeholder: 'Search...',
          style: { width: '100%', padding: '6px 10px 6px 28px', border: '1px solid #e2e8f0', borderRadius: 6, fontSize: 12, background: 'rgba(241,245,249,.5)', fontFamily: "'Inter', sans-serif", boxSizing: 'border-box', outline: 'none' }
        })
      ),

      // Nav Items
      React.createElement('div', { style: { display: 'flex', alignItems: 'center', gap: 2, overflowX: 'auto' } },
        navItems.map(item =>
          React.createElement('button', {
            key: item.id,
            onClick: () => setPage(item.id),
            style: {
              display: 'flex', alignItems: 'center', gap: 5, padding: '6px 10px', borderRadius: 6,
              fontSize: 13, border: 'none', cursor: 'pointer', fontFamily: "'Inter', sans-serif", fontWeight: 500,
              background: page === item.id ? 'rgba(255,143,0,.1)' : 'transparent',
              color: page === item.id ? '#212121' : '#475569',
              transition: 'background .15s',
              whiteSpace: 'nowrap',
            }
          }, item.label)
        )
      ),

      // Right side
      React.createElement('div', { style: { marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 8 } },
        React.createElement('div', { style: { width: 1, height: 20, background: '#e2e8f0' } }),
        // Bell
        React.createElement('button', {
          style: { position: 'relative', background: 'none', border: 'none', padding: 6, cursor: 'pointer', borderRadius: 6 }
        },
          React.createElement('svg', { viewBox: '0 0 24 24', width: 18, height: 18, stroke: '#64748b', fill: 'none', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' },
            React.createElement('path', { d: 'M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9' }),
            React.createElement('path', { d: 'M13.73 21a2 2 0 01-3.46 0' })
          ),
          React.createElement('div', { style: { position: 'absolute', top: 6, right: 6, width: 7, height: 7, background: '#FF8F00', borderRadius: '50%' } })
        ),
        // Sign In
        React.createElement('button', {
          onClick: () => setPage('login'),
          style: { background: '#1565C0', color: '#fff', border: 'none', padding: '6px 14px', borderRadius: 6, fontSize: 13, fontWeight: 500, cursor: 'pointer', fontFamily: "'Inter', sans-serif" }
        }, 'Sign In')
      )
    )
  );
}

Object.assign(window, { Navbar });
