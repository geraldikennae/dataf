// DataNexus — DatasetCard Component
// Exports: DatasetCard, MOCK_DATASETS

const MOCK_DATASETS = [
  { id: 1, title: 'Global Climate Change Dataset 2024', author: 'NASA Earth Data', format: 'CSV', size: '4.2 GB', downloads: 24831, views: 89204, updatedAt: '2025-01-12', description: 'Comprehensive climate measurements from 10,000 stations worldwide covering temperature, precipitation, and atmospheric data since 1950.', tags: ['climate', 'environment', 'nasa'], rating: 4.9 },
  { id: 2, title: 'Financial Market Microstructure Data', author: 'Bloomberg Research', format: 'Parquet', size: '18.7 GB', downloads: 12405, views: 45100, updatedAt: '2025-01-08', description: 'Tick-by-tick order book data for major equity exchanges. Includes bid/ask spreads, trade volumes, and market depth.', tags: ['finance', 'trading', 'hft'], rating: 4.7 },
  { id: 3, title: 'Genomics: Human Protein Atlas v23', author: 'Karolinska Institute', format: 'JSON', size: '2.1 GB', downloads: 8920, views: 33400, updatedAt: '2024-12-20', description: 'Spatial proteomics data across 44 human tissues. Antibody-based protein profiling with single-cell resolution.', tags: ['genomics', 'biology', 'proteins'], rating: 4.8 },
  { id: 4, title: 'Urban Mobility Patterns — 50 Cities', author: 'MIT Media Lab', format: 'CSV', size: '890 MB', downloads: 31200, views: 120000, updatedAt: '2025-01-10', description: 'Anonymized GPS mobility traces from 2M+ individuals across 50 global cities. Includes mode detection (walk, bike, transit, drive).', tags: ['mobility', 'urban', 'gps'], rating: 4.6 },
  { id: 5, title: 'Reddit Political Discourse 2020–2024', author: 'Stanford NLP Group', format: 'JSON', size: '6.3 GB', downloads: 19800, views: 78000, updatedAt: '2024-11-30', description: 'Scraped and preprocessed Reddit threads from 200+ political subreddits. Pre-cleaned for NLP tasks with sentiment and toxicity labels.', tags: ['nlp', 'politics', 'social-media'], rating: 4.4 },
  { id: 6, title: 'Satellite Imagery: Deforestation Watch', author: 'Global Forest Watch', format: 'Parquet', size: '31.4 GB', downloads: 7310, views: 28900, updatedAt: '2025-01-05', description: 'Monthly forest cover change detection across 60M km² of tropical forest. Derived from Sentinel-2 and Landsat-9.', tags: ['remote-sensing', 'environment', 'satellite'], rating: 4.9 },
];

const FORMAT_COLORS = {
  CSV: { bg: '#bbdefb', color: '#1565c0' },
  JSON: { bg: '#fff9c4', color: '#f57f17' },
  SQL: { bg: '#bbdefb', color: '#1565c0' },
  Parquet: { bg: '#f3e5f5', color: '#7b1fa2' },
};

function DatasetCard({ dataset, onClick }) {
  const [hovered, setHovered] = React.useState(false);
  const fmt = FORMAT_COLORS[dataset.format] || { bg: '#f1f5f9', color: '#475569' };

  return React.createElement('div', {
    onClick,
    onMouseEnter: () => setHovered(true),
    onMouseLeave: () => setHovered(false),
    style: {
      background: '#fff',
      border: '1px solid #e2e8f0',
      borderLeft: hovered ? '4px solid #1565C0' : '4px solid transparent',
      borderRadius: 8,
      display: 'flex',
      flexDirection: 'column',
      overflow: 'hidden',
      cursor: 'pointer',
      transition: 'all .2s',
      transform: hovered ? 'translateY(-4px)' : 'none',
      boxShadow: hovered ? '0 10px 15px -3px rgba(0,0,0,.08)' : 'none',
    }
  },
    // Header
    React.createElement('div', { style: { padding: '14px 14px 8px' } },
      React.createElement('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' } },
        React.createElement('span', {
          style: { fontFamily: "'JetBrains Mono', monospace", fontSize: 10, fontWeight: 500, padding: '2px 8px', borderRadius: 4, background: fmt.bg, color: fmt.color }
        }, dataset.format),
        React.createElement('span', { style: { fontSize: 10, color: '#94a3b8', display: 'flex', alignItems: 'center', gap: 3 } },
          new Date(dataset.updatedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
        )
      ),
      React.createElement('div', { style: { fontWeight: 600, fontSize: 14, lineHeight: 1.35, margin: '8px 0 3px', color: '#212121' } }, dataset.title),
      React.createElement('div', { style: { fontSize: 11, color: '#64748b' } }, 'by ', React.createElement('span', { style: { color: '#212121', fontWeight: 500 } }, dataset.author))
    ),
    // Body
    React.createElement('div', { style: { padding: '4px 14px 10px', flex: 1 } },
      React.createElement('div', { style: { fontSize: 12, color: '#64748b', lineHeight: 1.5, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' } }, dataset.description),
      React.createElement('div', { style: { display: 'flex', flexWrap: 'wrap', gap: 4, marginTop: 8 } },
        dataset.tags.slice(0, 3).map(tag =>
          React.createElement('span', { key: tag, style: { fontSize: 10, background: '#f1f5f9', color: '#64748b', padding: '2px 8px', borderRadius: 9999 } }, '#' + tag)
        )
      )
    ),
    // Footer
    React.createElement('div', {
      style: { padding: '8px 14px', background: 'rgba(241,245,249,.5)', borderTop: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 11, color: '#94a3b8' }
    },
      React.createElement('div', { style: { display: 'flex', gap: 12 } },
        React.createElement('span', null, '↓ ' + dataset.downloads.toLocaleString()),
        React.createElement('span', null, '👁 ' + dataset.views.toLocaleString())
      ),
      React.createElement('span', { style: { fontFamily: "'JetBrains Mono', monospace", fontWeight: 500, fontSize: 11 } }, dataset.size)
    )
  );
}

Object.assign(window, { DatasetCard, MOCK_DATASETS });
