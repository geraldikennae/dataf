// DataNexus — Discussions Page
// Exports: DiscussionsPage

const MOCK_DISCUSSIONS = [
  { id: 1, title: 'Best practices for handling missing values in this dataset?', author: 'DataNewbie', avatar: 'DN', category: 'Q&A', replies: 12, votes: 45, lastActivity: '2 hours ago', pinned: false },
  { id: 2, title: 'Share your high scores! (Validation set leaderboard)', author: 'KagglerPro', avatar: 'KP', category: 'General', replies: 89, votes: 120, lastActivity: '10 mins ago', pinned: false },
  { id: 3, title: 'Possible data leakage in column "Transaction_Date" — discussion', author: 'SherlockData', avatar: 'SD', category: 'Data', replies: 34, votes: 210, lastActivity: '1 day ago', pinned: false },
  { id: 4, title: 'Welcome to the competition! Getting started guide.', author: 'HostTeam', avatar: 'HT', category: 'Announcements', replies: 5, votes: 500, lastActivity: '1 week ago', pinned: true },
  { id: 5, title: 'Feature engineering ideas — what worked for you?', author: 'MLEngineer42', avatar: 'ML', category: 'General', replies: 57, votes: 88, lastActivity: '3 hours ago', pinned: false },
  { id: 6, title: 'XGBoost vs LightGBM for tabular data — benchmark results', author: 'GradientBooster', avatar: 'GB', category: 'Q&A', replies: 23, votes: 175, lastActivity: '5 hours ago', pinned: false },
];

const CATEGORY_COLORS = {
  'Q&A': { bg: '#e3f2fd', color: '#1565C0' },
  'General': { bg: '#f1f5f9', color: '#475569' },
  'Data': { bg: '#fef3c7', color: '#b45309' },
  'Announcements': { bg: '#dcfce7', color: '#166534' },
};

const AVATAR_COLORS = ['#1565C0', '#2E7D32', '#7B1FA2', '#C62828', '#00695C', '#E65100'];

function DiscussionsPage({ setPage }) {
  const [tab, setTab] = React.useState('all');
  const [search, setSearch] = React.useState('');

  const filtered = MOCK_DISCUSSIONS.filter(d =>
    (tab === 'all' || d.category.toLowerCase() === tab) &&
    (search === '' || d.title.toLowerCase().includes(search.toLowerCase()))
  );
  const sorted = [...filtered].sort((a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0));

  const tabs = [
    { id: 'all', label: 'All' },
    { id: 'general', label: 'General' },
    { id: 'q&a', label: 'Q&A' },
    { id: 'data', label: 'Data' },
    { id: 'announcements', label: 'Announcements' },
  ];

  return React.createElement('div', { style: { maxWidth: 900, margin: '0 auto', padding: '32px 24px' } },
    // Header
    React.createElement('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 24, flexWrap: 'wrap', gap: 12 } },
      React.createElement('div', null,
        React.createElement('h1', { style: { fontSize: 26, fontWeight: 700, margin: '0 0 4px' } }, 'Discussions'),
        React.createElement('p', { style: { fontSize: 13, color: '#64748b', margin: 0 } }, 'Ask questions, share insights, and discuss with the community.')
      ),
      React.createElement('button', { style: { background: '#1565C0', color: '#fff', border: 'none', borderRadius: 6, padding: '9px 16px', fontSize: 13, fontWeight: 500, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6, fontFamily: "'Inter',sans-serif" } },
        '+ New Topic'
      )
    ),

    // Tab bar + search
    React.createElement('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20, flexWrap: 'wrap', gap: 10 } },
      React.createElement('div', { style: { display: 'flex', gap: 4, background: '#f1f5f9', borderRadius: 8, padding: 3 } },
        tabs.map(t => React.createElement('button', {
          key: t.id, onClick: () => setTab(t.id),
          style: { padding: '6px 12px', border: 'none', borderRadius: 6, fontSize: 12, fontWeight: 500, cursor: 'pointer', fontFamily: "'Inter',sans-serif", background: tab === t.id ? '#fff' : 'transparent', color: tab === t.id ? '#212121' : '#64748b', boxShadow: tab === t.id ? '0 1px 3px rgba(0,0,0,.08)' : 'none', transition: 'all .15s' }
        }, t.label))
      ),
      React.createElement('div', { style: { position: 'relative' } },
        React.createElement('svg', { viewBox: '0 0 24 24', width: 13, height: 13, stroke: '#94a3b8', fill: 'none', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round', style: { position: 'absolute', left: 9, top: '50%', transform: 'translateY(-50%)' } },
          React.createElement('circle', { cx: 11, cy: 11, r: 8 }),
          React.createElement('line', { x1: 21, y1: 21, x2: 16.65, y2: 16.65 })
        ),
        React.createElement('input', {
          value: search, onChange: e => setSearch(e.target.value),
          placeholder: 'Search discussions...',
          style: { padding: '7px 12px 7px 30px', border: '1px solid #e2e8f0', borderRadius: 6, fontSize: 12, fontFamily: "'Inter',sans-serif", outline: 'none', width: 220 }
        })
      )
    ),

    // Discussion list
    React.createElement('div', { style: { display: 'flex', flexDirection: 'column', gap: 6 } },
      sorted.map((d, idx) => {
        const cc = CATEGORY_COLORS[d.category] || { bg: '#f1f5f9', color: '#475569' };
        const avatarColor = AVATAR_COLORS[idx % AVATAR_COLORS.length];
        return React.createElement('div', {
          key: d.id,
          style: { background: '#fff', border: '1px solid #e2e8f0', borderRadius: 8, padding: '14px 16px', cursor: 'pointer', transition: 'background .15s', display: 'flex', alignItems: 'center', gap: 14 },
          onMouseEnter: e => e.currentTarget.style.background = '#f8fafc',
          onMouseLeave: e => e.currentTarget.style.background = '#fff'
        },
          // Avatar
          React.createElement('div', { style: { width: 36, height: 36, borderRadius: 9999, background: avatarColor, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: 11, fontWeight: 700, flexShrink: 0 } }, d.avatar),

          // Content
          React.createElement('div', { style: { flex: 1, minWidth: 0 } },
            React.createElement('div', { style: { display: 'flex', alignItems: 'center', gap: 8, marginBottom: 3, minWidth: 0 } },
              d.pinned && React.createElement('span', { style: { fontSize: 10, background: '#dcfce7', color: '#166534', padding: '1px 6px', borderRadius: 4, fontWeight: 600, flexShrink: 0 } }, '📌 Pinned'),
              React.createElement('span', { style: { fontWeight: 600, fontSize: 13, color: '#212121', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', flex: 1, minWidth: 0 } }, d.title),
              React.createElement('span', { style: { fontSize: 10, fontWeight: 500, padding: '1px 7px', borderRadius: 4, background: cc.bg, color: cc.color, flexShrink: 0 } }, d.category)
            ),
            React.createElement('div', { style: { fontSize: 11, color: '#94a3b8', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' } },
              React.createElement('span', null, `by `),
              React.createElement('span', { style: { fontWeight: 500, color: '#475569' } }, d.author),
              React.createElement('span', null, ` · Last activity ${d.lastActivity}`)
            )
          ),

          // Stats
          React.createElement('div', { style: { display: 'flex', gap: 16, flexShrink: 0 } },
            React.createElement('div', { style: { textAlign: 'center', minWidth: 44 } },
              React.createElement('div', { style: { fontSize: 14, fontWeight: 700, color: '#212121' } }, d.votes),
              React.createElement('div', { style: { fontSize: 10, color: '#94a3b8' } }, 'Votes')
            ),
            React.createElement('div', { style: { textAlign: 'center', minWidth: 44 } },
              React.createElement('div', { style: { fontSize: 14, fontWeight: 700, color: '#212121' } }, d.replies),
              React.createElement('div', { style: { fontSize: 10, color: '#94a3b8' } }, 'Replies')
            )
          )
        );
      }),
      sorted.length === 0 && React.createElement('div', { style: { textAlign: 'center', padding: '60px 0', color: '#94a3b8', fontSize: 13 } }, 'No discussions found.')
    )
  );
}

Object.assign(window, { DiscussionsPage });
