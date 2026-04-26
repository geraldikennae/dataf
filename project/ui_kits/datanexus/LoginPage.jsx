// DataNexus — Login Page
// Exports: LoginPage

function LoginPage({ setPage }) {
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [loading, setLoading] = React.useState(false);
  const [success, setSuccess] = React.useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => { setLoading(false); setSuccess(true); setTimeout(() => setPage('home'), 1000); }, 1400);
  };

  return React.createElement('div', {
    style: { minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'hsl(210,40%,96%)', padding: 24 }
  },
    React.createElement('div', { style: { background: '#fff', border: '1px solid #e2e8f0', borderRadius: 12, padding: '36px 32px', width: '100%', maxWidth: 400, boxShadow: '0 4px 6px -1px rgba(0,0,0,.07)' } },
      // Logo
      React.createElement('div', { style: { display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: 24 } },
        React.createElement('div', { style: { background: '#1565C0', borderRadius: 10, padding: '10px', display: 'flex', marginBottom: 14 } },
          React.createElement('svg', { viewBox: '0 0 24 24', width: 28, height: 28, stroke: '#fff', fill: 'none', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' },
            React.createElement('ellipse', { cx: 12, cy: 5, rx: 9, ry: 3 }),
            React.createElement('path', { d: 'M3 5v14c0 1.66 4.03 3 9 3s9-1.34 9-3V5' }),
            React.createElement('path', { d: 'M3 12c0 1.66 4.03 3 9 3s9-1.34 9-3' })
          )
        ),
        React.createElement('div', { style: { fontSize: 20, fontWeight: 700, color: '#212121', marginBottom: 4 } }, 'Sign in to DataNexus'),
        React.createElement('div', { style: { fontSize: 13, color: '#94a3b8' } }, 'Enter your email below to access your account')
      ),

      success
        ? React.createElement('div', { style: { textAlign: 'center', padding: '20px 0', color: '#2E7D32', fontSize: 14, fontWeight: 500 } }, '✓ Welcome back! Redirecting...')
        : React.createElement('form', { onSubmit: handleSubmit },
          // Email
          React.createElement('div', { style: { marginBottom: 14 } },
            React.createElement('label', { style: { display: 'block', fontSize: 12, fontWeight: 500, marginBottom: 5, color: '#212121' } }, 'Email'),
            React.createElement('input', { type: 'email', value: email, onChange: e => setEmail(e.target.value), placeholder: 'name@example.com', required: true, style: { width: '100%', padding: '9px 12px', border: '1px solid #e2e8f0', borderRadius: 6, fontSize: 13, fontFamily: "'Inter',sans-serif", boxSizing: 'border-box', outline: 'none' } })
          ),
          // Password
          React.createElement('div', { style: { marginBottom: 20 } },
            React.createElement('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 5 } },
              React.createElement('label', { style: { fontSize: 12, fontWeight: 500, color: '#212121' } }, 'Password'),
              React.createElement('a', { href: '#', style: { fontSize: 12, color: '#1565C0', textDecoration: 'none' } }, 'Forgot password?')
            ),
            React.createElement('input', { type: 'password', value: password, onChange: e => setPassword(e.target.value), required: true, placeholder: '••••••••', style: { width: '100%', padding: '9px 12px', border: '1px solid #e2e8f0', borderRadius: 6, fontSize: 13, fontFamily: "'Inter',sans-serif", boxSizing: 'border-box', outline: 'none' } })
          ),
          // Submit
          React.createElement('button', { type: 'submit', disabled: loading, style: { width: '100%', background: loading ? '#64748b' : '#1565C0', color: '#fff', border: 'none', borderRadius: 6, padding: '11px', fontSize: 14, fontWeight: 600, cursor: loading ? 'not-allowed' : 'pointer', fontFamily: "'Inter',sans-serif", display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, transition: 'background .15s' } },
            loading && React.createElement('svg', { viewBox: '0 0 24 24', width: 16, height: 16, stroke: '#fff', fill: 'none', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round', style: { animation: 'spin 1s linear infinite' } },
              React.createElement('path', { d: 'M21 12a9 9 0 11-6.219-8.56' })
            ),
            loading ? 'Signing in...' : 'Sign In'
          ),
          // Divider
          React.createElement('div', { style: { position: 'relative', margin: '20px 0', display: 'flex', alignItems: 'center', gap: 12 } },
            React.createElement('div', { style: { flex: 1, height: 1, background: '#e2e8f0' } }),
            React.createElement('span', { style: { fontSize: 11, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '.05em' } }, 'Or continue with'),
            React.createElement('div', { style: { flex: 1, height: 1, background: '#e2e8f0' } })
          ),
          // GitHub
          React.createElement('button', { type: 'button', style: { width: '100%', background: '#fff', color: '#212121', border: '1px solid #e2e8f0', borderRadius: 6, padding: '10px', fontSize: 13, fontWeight: 500, cursor: 'pointer', fontFamily: "'Inter',sans-serif", display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 } },
            React.createElement('svg', { viewBox: '0 0 24 24', width: 16, height: 16, fill: '#212121' },
              React.createElement('path', { d: 'M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z' })
            ),
            'GitHub'
          )
        ),

      // Footer
      React.createElement('div', { style: { textAlign: 'center', marginTop: 20, fontSize: 13, color: '#94a3b8' } },
        "Don't have an account? ",
        React.createElement('a', { href: '#', style: { color: '#1565C0', fontWeight: 500, textDecoration: 'none' } }, 'Sign up')
      )
    ),
    React.createElement('style', null, '@keyframes spin { to { transform: rotate(360deg); } }')
  );
}

Object.assign(window, { LoginPage });
