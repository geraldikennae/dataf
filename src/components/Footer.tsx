export default function Footer() {
  const cols: Record<string, string[]> = {
    Platform:  ['Explore', 'Publish', 'API', 'Pricing'],
    Resources: ['Documentation', 'Community', 'Blog', 'Help Center'],
    Legal:     ['Privacy Policy', 'Terms of Service', 'Data License'],
  }

  return (
    <footer style={{ borderTop: '1px solid var(--border)', background: 'var(--bg-muted)', padding: '40px 24px 32px' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 32 }}>
        <div>
          <h4 style={{ fontWeight: 700, fontSize: 14, marginBottom: 8, color: 'var(--fg)' }}>DataNexus</h4>
          <p style={{ fontSize: 12, color: 'var(--fg-muted)', lineHeight: 1.6 }}>
            The global platform for discovering, sharing, and collaborating on datasets.
          </p>
        </div>
        {Object.entries(cols).map(([title, links]) => (
          <div key={title}>
            <h5 style={{ fontSize: 12, fontWeight: 600, marginBottom: 10, color: 'var(--fg)' }}>{title}</h5>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 7 }}>
              {links.map(l => (
                <li key={l}>
                  <a href="#" style={{ fontSize: 12, color: 'var(--fg-muted)' }}>{l}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div style={{ maxWidth: 1100, margin: '24px auto 0', paddingTop: 20, borderTop: '1px solid var(--border)', textAlign: 'center', fontSize: 11, color: 'var(--fg-subtle)' }}>
        © 2025 DataNexus Inc. All rights reserved.
      </div>
    </footer>
  )
}
