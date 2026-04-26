// DataNexus — Models Page
// Exports: ModelsPage

const MOCK_MODELS = [
  { id: 1, title: 'Llama-3-8b', author: 'Meta', framework: 'PyTorch', downloads: '2.5M', likes: '45k', updated: '2 days ago', description: 'The official Meta Llama 3 8B pre-trained model for text generation and instruction following.' },
  { id: 2, title: 'BERT Base Uncased', author: 'Google', framework: 'TensorFlow', downloads: '50M+', likes: '120k', updated: '1 year ago', description: 'Pre-trained model on English language using a masked language modeling (MLM) objective.' },
  { id: 3, title: 'Stable Diffusion XL', author: 'Stability AI', framework: 'PyTorch', downloads: '10M', likes: '80k', updated: '4 months ago', description: 'A latent text-to-image diffusion model capable of generating photo-realistic images given any text input.' },
  { id: 4, title: 'Whisper Large v3', author: 'OpenAI', framework: 'JAX', downloads: '5M', likes: '60k', updated: '3 months ago', description: 'Robust Speech Recognition via Large-Scale Weak Supervision. Supports 99 languages.' },
  { id: 5, title: 'Mistral 7B Instruct', author: 'Mistral AI', framework: 'PyTorch', downloads: '8.1M', likes: '72k', updated: '1 month ago', description: 'Instruction fine-tuned version of Mistral 7B. Outperforms Llama 2 13B on all benchmarks.' },
  { id: 6, title: 'SegmentAnything (SAM)', author: 'Meta', framework: 'PyTorch', downloads: '3.2M', likes: '38k', updated: '6 months ago', description: 'Segment Anything Model — zero-shot generalization to unfamiliar objects and images.' },
  { id: 7, title: 'CLIP ViT-L/14', author: 'OpenAI', framework: 'PyTorch', downloads: '12M', likes: '95k', updated: '2 years ago', description: 'Contrastive Language-Image Pre-Training. Connects text and images in a shared embedding space.' },
  { id: 8, title: 'T5-Base', author: 'Google', framework: 'TensorFlow', downloads: '18M', likes: '55k', updated: '1 year ago', description: 'Text-To-Text Transfer Transformer. A unified framework for NLP tasks as text-to-text problems.' },
];

const FRAMEWORK_COLORS = {
  PyTorch: { bg: '#fee2e2', color: '#b91c1c' },
  TensorFlow: { bg: '#fef3c7', color: '#b45309' },
  JAX: { bg: '#ede9fe', color: '#6d28d9' },
};

function ModelsPage({ setPage }) {
  const [search, setSearch] = React.useState('');
  const [activeFramework, setActiveFramework] = React.useState('All');

  const filtered = MOCK_MODELS.filter(m =>
    (activeFramework === 'All' || m.framework === activeFramework) &&
    (search === '' || m.title.toLowerCase().includes(search.toLowerCase()) || m.author.toLowerCase().includes(search.toLowerCase()))
  );

  return React.createElement('div', { style: { maxWidth: 1100, margin: '0 auto', padding: '32px 24px' } },
    // Header
    React.createElement('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 28, flexWrap: 'wrap', gap: 12 } },
      React.createElement('div', null,
        React.createElement('h1', { style: { fontSize: 26, fontWeight: 700, margin: '0 0 4px' } }, 'Models'),
        React.createElement('p', { style: { fontSize: 13, color: '#64748b', margin: 0 } }, 'Discover and use pre-trained models for your projects.')
      ),
      React.createElement('button', {
        style: { background: '#1565C0', color: '#fff', border: 'none', borderRadius: 6, padding: '9px 16px', fontSize: 13, fontWeight: 500, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6, fontFamily: "'Inter',sans-serif" }
      }, '+ New Model')
    ),

    // Search + framework filter
    React.createElement('div', { style: { display: 'flex', gap: 10, marginBottom: 24, flexWrap: 'wrap' } },
      React.createElement('div', { style: { position: 'relative', flex: 1, maxWidth: 380 } },
        React.createElement('svg', { viewBox: '0 0 24 24', width: 13, height: 13, stroke: '#94a3b8', fill: 'none', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round', style: { position: 'absolute', left: 9, top: '50%', transform: 'translateY(-50%)' } },
          React.createElement('circle', { cx: 11, cy: 11, r: 8 }),
          React.createElement('line', { x1: 21, y1: 21, x2: 16.65, y2: 16.65 })
        ),
        React.createElement('input', {
          value: search, onChange: e => setSearch(e.target.value),
          placeholder: 'Search models...',
          style: { width: '100%', padding: '8px 12px 8px 30px', border: '1px solid #e2e8f0', borderRadius: 6, fontSize: 13, fontFamily: "'Inter',sans-serif", boxSizing: 'border-box', outline: 'none' }
        })
      ),
      ['All', 'PyTorch', 'TensorFlow', 'JAX'].map(f =>
        React.createElement('button', {
          key: f, onClick: () => setActiveFramework(f),
          style: { padding: '8px 14px', border: '1px solid #e2e8f0', borderRadius: 6, background: activeFramework === f ? '#e3f2fd' : '#fff', color: activeFramework === f ? '#1565C0' : '#475569', fontSize: 12, fontWeight: activeFramework === f ? 600 : 400, cursor: 'pointer', fontFamily: "'Inter',sans-serif" }
        }, f)
      )
    ),

    // Model grid
    React.createElement('div', { style: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(240px,1fr))', gap: 16 } },
      filtered.map(model => {
        const fc = FRAMEWORK_COLORS[model.framework] || { bg: '#f1f5f9', color: '#475569' };
        return React.createElement('div', {
          key: model.id,
          style: { background: '#fff', border: '1px solid #e2e8f0', borderRadius: 8, padding: 18, cursor: 'pointer', transition: 'box-shadow .15s, transform .15s', display: 'flex', flexDirection: 'column', gap: 10 },
          onMouseEnter: e => { e.currentTarget.style.boxShadow = '0 10px 15px -3px rgba(0,0,0,.08)'; e.currentTarget.style.transform = 'translateY(-2px)'; },
          onMouseLeave: e => { e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.transform = 'none'; }
        },
          // Top row
          React.createElement('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' } },
            React.createElement('div', { style: { background: '#e3f2fd', borderRadius: 8, padding: '8px', display: 'flex' } },
              React.createElement('svg', { viewBox: '0 0 24 24', width: 20, height: 20, stroke: '#1565C0', fill: 'none', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' },
                React.createElement('rect', { x: 2, y: 7, width: 20, height: 14, rx: 2, ry: 2 }),
                React.createElement('path', { d: 'M16 21V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v16' })
              )
            ),
            React.createElement('span', { style: { fontSize: 10, fontWeight: 500, padding: '2px 8px', borderRadius: 4, background: fc.bg, color: fc.color, fontFamily: "'JetBrains Mono',monospace" } }, model.framework)
          ),
          // Title + author
          React.createElement('div', null,
            React.createElement('div', { style: { fontWeight: 600, fontSize: 14, color: '#212121', marginBottom: 2 } }, model.title),
            React.createElement('div', { style: { fontSize: 11, color: '#94a3b8' } }, 'by ' + model.author)
          ),
          // Description
          React.createElement('div', { style: { fontSize: 12, color: '#64748b', lineHeight: 1.5, display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden', flex: 1 } }, model.description),
          // Stats
          React.createElement('div', { style: { display: 'flex', justifyContent: 'space-between', fontSize: 11, color: '#94a3b8', paddingTop: 8, borderTop: '1px solid #e2e8f0' } },
            React.createElement('span', null, '↓ ' + model.downloads),
            React.createElement('span', null, '👍 ' + model.likes),
            React.createElement('span', null, model.updated)
          )
        );
      })
    )
  );
}

Object.assign(window, { ModelsPage });
