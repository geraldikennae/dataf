interface DarkToggleProps {
  dark: boolean
  setDark: (fn: (d: boolean) => boolean) => void
}

export default function DarkToggle({ dark, setDark }: DarkToggleProps) {
  return (
    <button
      onClick={() => setDark(d => !d)}
      title={dark ? 'Switch to light mode' : 'Switch to dark mode'}
      style={{
        position: 'fixed', bottom: 20, right: 20, zIndex: 999,
        width: 40, height: 40, borderRadius: 9999,
        background: dark ? '#334155' : '#fff',
        border: `1px solid ${dark ? '#475569' : '#e2e8f0'}`,
        boxShadow: '0 2px 8px rgba(0,0,0,.15)',
        cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
        transition: 'all .2s',
      }}
    >
      {dark ? (
        <svg viewBox="0 0 24 24" width={16} height={16} stroke="#f1f5f9" fill="none" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
          <circle cx={12} cy={12} r={5} />
          <line x1={12} y1={1} x2={12} y2={3} />
          <line x1={12} y1={21} x2={12} y2={23} />
          <line x1={4.22} y1={4.22} x2={5.64} y2={5.64} />
          <line x1={18.36} y1={18.36} x2={19.78} y2={19.78} />
          <line x1={1} y1={12} x2={3} y2={12} />
          <line x1={21} y1={12} x2={23} y2={12} />
          <line x1={4.22} y1={19.78} x2={5.64} y2={18.36} />
          <line x1={18.36} y1={5.64} x2={19.78} y2={4.22} />
        </svg>
      ) : (
        <svg viewBox="0 0 24 24" width={16} height={16} stroke="#475569" fill="none" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
        </svg>
      )}
    </button>
  )
}
