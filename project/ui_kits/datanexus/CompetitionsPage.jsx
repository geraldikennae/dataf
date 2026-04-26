// DataNexus — Competitions Page
// Exports: CompetitionsPage

const COMPETITIONS = [
  { id: 1, title: 'LLM Prompt Recovery', description: 'Recover the prompt used to transform one text into another.', prize: '$200,000', teams: 1240, deadline: '2 months left', type: 'Featured', gradient: 'linear-gradient(135deg,#667eea,#764ba2)' },
  { id: 2, title: 'Home Credit — Credit Risk Stability', description: 'Predict which clients are likely to default on their loans.', prize: '$105,000', teams: 3400, deadline: '1 month left', type: 'Featured', gradient: 'linear-gradient(135deg,#f6d365,#fda085)' },
  { id: 3, title: 'Leash Bio — Predict New Medicines', description: 'Predict small molecule binding to protein targets.', prize: '$50,000', teams: 890, deadline: '3 months left', type: 'Research', gradient: 'linear-gradient(135deg,#84fab0,#8fd3f4)' },
  { id: 4, title: 'PlantTraits2024 — FGVC11', description: 'Predict plant traits from images and ancillary data.', prize: 'Knowledge', teams: 120, deadline: '15 days left', type: 'Community', gradient: 'linear-gradient(135deg,#a18cd1,#fbc2eb)' },
];

const TYPE_COLORS = { Featured: { bg: '#1565C0', color: '#fff' }, Research: { bg: '#2E7D32', color: '#fff' }, Community: { bg: '#f1f5f9', color: '#475569' } };

function CompetitionsPage({ setPage }) {
  const [filter, setFilter] = React.useState('All');

  return React.createElement('div', { style: { maxWidth: 1000, margin: '0 auto', padding: '32px 24px' } },
    React.createElement('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 24, flexWrap: 'wrap', gap: 12 } },
      React.createElement('div', null,
        React.createElement('h1', { style: { fontSize: 26, fontWeight: 700, margin: '0 0 4px' } }, 'Competitions'),
        React.createElement('p', { style: { fontSize: 13, color: '#64748b', margin: 0 } }, 'Grow your data science skills by competing in our exciting competitions.')
      ),
      React.createElement('button', { style: { background: '#1565C0', color: '#fff', border: 'none', borderRadius: 6, padding: '9px 16px', fontSize: 13, fontWeight: 500, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6, fontFamily: "'Inter',sans-serif" } },
        React.createElement('svg', { viewBox: '0 0 24 24', width: 14, height: 14, stroke: '#fff', fill: 'none', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' },
          React.createElement('path', { d: 'M6 9H4.5a2.5 2.5 0 010-5H6' }),
          React.createElement('path', { d: 'M18 9h1.5a2.5 2.5 0 000-5H18' }),
          React.createElement('path', { d: 'M4 22h16' }),
          React.createElement('path', { d: 'M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22' }),
          React.createElement('path', { d: 'M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22' }),
          React.createElement('path', { d: 'M18 2H6v7a6 6 0 0012 0V2z' })
        ),
        'Host a Competition'
      )
    ),

    React.createElement('div', { style: { display: 'flex', gap: 8, marginBottom: 24 } },
      ['All', 'Active', 'Completed'].map(f =>
        React.createElement('button', {
          key: f, onClick: () => setFilter(f),
          style: { padding: '7px 14px', border: '1px solid #e2e8f0', borderRadius: 6, background: filter === f ? '#e3f2fd' : '#fff', color: filter === f ? '#1565C0' : '#475569', fontSize: 13, fontWeight: filter === f ? 600 : 400, cursor: 'pointer', fontFamily: "'Inter',sans-serif" }
        }, f)
      )
    ),

    React.createElement('div', { style: { display: 'flex', flexDirection: 'column', gap: 16 } },
      COMPETITIONS.map(comp => {
        const tc = TYPE_COLORS[comp.type] || TYPE_COLORS.Community;
        return React.createElement('div', {
          key: comp.id,
          style: { background: '#fff', border: '1px solid #e2e8f0', borderRadius: 8, overflow: 'hidden', display: 'flex', transition: 'box-shadow .2s', cursor: 'pointer' },
          onMouseEnter: e => e.currentTarget.style.boxShadow = '0 10px 15px -3px rgba(0,0,0,.08)',
          onMouseLeave: e => e.currentTarget.style.boxShadow = 'none'
        },
          React.createElement('div', { style: { width: 140, flexShrink: 0, background: comp.gradient, minHeight: 100 } }),
          React.createElement('div', { style: { flex: 1, padding: '18px 20px' } },
            React.createElement('span', { style: { fontSize: 11, fontWeight: 600, padding: '2px 8px', borderRadius: 9999, background: tc.bg, color: tc.color, display: 'inline-block', marginBottom: 6 } }, comp.type),
            React.createElement('div', { style: { fontSize: 16, fontWeight: 700, color: '#212121', marginBottom: 4 } }, comp.title),
            React.createElement('div', { style: { fontSize: 13, color: '#64748b', marginBottom: 12 } }, comp.description),
            React.createElement('div', { style: { display: 'flex', gap: 20, fontSize: 12, color: '#94a3b8' } },
              React.createElement('span', { style: { color: '#2E7D32', fontWeight: 600 } }, comp.prize),
              React.createElement('span', null, comp.teams.toLocaleString() + ' Teams'),
              React.createElement('span', null, '⏱ ' + comp.deadline)
            )
          ),
          React.createElement('div', { style: { padding: 18, display: 'flex', alignItems: 'center', borderLeft: '1px solid #e2e8f0', background: '#fafafa' } },
            React.createElement('button', { style: { background: '#fff', border: '1px solid #e2e8f0', borderRadius: 6, padding: '8px 16px', fontSize: 13, fontWeight: 500, cursor: 'pointer', fontFamily: "'Inter',sans-serif", display: 'flex', alignItems: 'center', gap: 4 } }, 'Join →')
          )
        );
      })
    )
  );
}

Object.assign(window, { CompetitionsPage });
