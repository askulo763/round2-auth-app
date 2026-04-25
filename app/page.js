import Link from 'next/link'

export default function Home() {
  return (
    <main style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '2rem',
      background: 'radial-gradient(ellipse at 60% 0%, #0f2040 0%, #080c14 60%)',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Grid background */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: 'linear-gradient(rgba(59,130,246,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(59,130,246,0.04) 1px, transparent 1px)',
        backgroundSize: '60px 60px',
        pointerEvents: 'none',
      }} />

      {/* Glow orb */}
      <div style={{
        position: 'absolute', top: '-200px', right: '-100px',
        width: '600px', height: '600px',
        background: 'radial-gradient(circle, rgba(59,130,246,0.12) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div style={{ position: 'relative', textAlign: 'center', maxWidth: '680px' }}>
        {/* Badge */}
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: '8px',
          background: 'rgba(59,130,246,0.1)', border: '1px solid rgba(59,130,246,0.25)',
          borderRadius: '100px', padding: '6px 16px', marginBottom: '2rem',
          fontSize: '0.8rem', color: '#93c5fd', letterSpacing: '0.05em',
          textTransform: 'uppercase', fontWeight: 500,
        }}>
          <span style={{
            width: 8, height: 8, borderRadius: '50%',
            background: '#3b82f6',
            boxShadow: '0 0 8px #3b82f6',
            display: 'inline-block',
            animation: 'pulse 2s infinite',
          }} />
          Round 2 Assignment — Live
        </div>

        <h1 style={{
          fontFamily: 'Syne, sans-serif',
          fontSize: 'clamp(2.5rem, 6vw, 4.5rem)',
          fontWeight: 800,
          lineHeight: 1.05,
          marginBottom: '1.5rem',
          background: 'linear-gradient(135deg, #f0f4ff 0%, #93c5fd 50%, #67e8f9 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          letterSpacing: '-0.02em',
        }}>
          Auth, built<br />from scratch.
        </h1>

        <p style={{
          fontSize: '1.15rem', color: '#94a3b8', lineHeight: 1.7,
          marginBottom: '2.5rem', maxWidth: '480px', margin: '0 auto 2.5rem',
        }}>
          Full-stack authentication with real user signup, login, protected routes, and a live database — deployed on Vercel.
        </p>

        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link href="/signup" style={{
            background: 'linear-gradient(135deg, #3b82f6, #0ea5e9)',
            color: '#fff', padding: '14px 32px', borderRadius: '12px',
            fontWeight: 600, fontSize: '1rem', textDecoration: 'none',
            boxShadow: '0 4px 24px rgba(59,130,246,0.35)',
            transition: 'transform 0.2s, box-shadow 0.2s',
            display: 'inline-block',
          }}>
            Get Started →
          </Link>
          <Link href="/login" style={{
            background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.12)',
            color: '#cbd5e1', padding: '14px 32px', borderRadius: '12px',
            fontWeight: 500, fontSize: '1rem', textDecoration: 'none',
            display: 'inline-block',
          }}>
            Sign In
          </Link>
        </div>

        {/* Feature pills */}
        <div style={{
          display: 'flex', gap: '12px', justifyContent: 'center',
          flexWrap: 'wrap', marginTop: '3.5rem',
        }}>
          {['Next.js 15', 'Supabase Auth', 'PostgreSQL', 'Row Level Security', 'Vercel Deploy'].map(f => (
            <span key={f} style={{
              background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: '8px', padding: '6px 14px',
              fontSize: '0.8rem', color: '#64748b', fontWeight: 500,
            }}>{f}</span>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.4; }
        }
      `}</style>
    </main>
  )
}
