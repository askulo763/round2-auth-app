import { createClient } from '../../lib/supabase-server'
import { redirect } from 'next/navigation'
import LogoutButton from './LogoutButton'

export default async function DashboardPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) redirect('/login')

  // Fetch profile
  const { data: profile } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user.id)
    .single()

  const name = profile?.full_name || user.email?.split('@')[0] || 'User'
  const initial = name.charAt(0).toUpperCase()
  const joinDate = new Date(user.created_at).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })

  return (
    <main style={{
      minHeight: '100vh',
      background: 'radial-gradient(ellipse at 50% -20%, #0f1e36 0%, #080c14 55%)',
      padding: '0',
    }}>
      {/* Navbar */}
      <nav style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '1.25rem 2rem',
        borderBottom: '1px solid #1e2d45',
        background: 'rgba(8,12,20,0.8)',
        backdropFilter: 'blur(12px)',
        position: 'sticky', top: 0, zIndex: 10,
      }}>
        <span style={{
          fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: '1.25rem',
          background: 'linear-gradient(135deg, #3b82f6, #06b6d4)',
          WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
          letterSpacing: '-0.02em',
        }}>AuthApp</span>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{
            width: 36, height: 36, borderRadius: '50%',
            background: 'linear-gradient(135deg, #3b82f6, #06b6d4)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: '0.95rem', color: '#fff',
          }}>{initial}</div>
          <LogoutButton />
        </div>
      </nav>

      <div style={{ maxWidth: '900px', margin: '0 auto', padding: '3rem 2rem' }}>
        {/* Welcome */}
        <div style={{ marginBottom: '2.5rem' }}>
          <p style={{ color: '#64748b', fontSize: '0.875rem', marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 500 }}>
            Dashboard
          </p>
          <h1 style={{
            fontFamily: 'Syne, sans-serif', fontWeight: 800,
            fontSize: 'clamp(1.75rem, 4vw, 2.75rem)',
            background: 'linear-gradient(135deg, #f0f4ff, #93c5fd)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
            letterSpacing: '-0.02em', lineHeight: 1.1,
          }}>
            Welcome back, {name} 👋
          </h1>
          <p style={{ color: '#64748b', marginTop: '0.75rem' }}>
            You&apos;re successfully authenticated. Here&apos;s your account overview.
          </p>
        </div>

        {/* Stats grid */}
        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '1rem', marginBottom: '2rem',
        }}>
          {[
            { label: 'Status', value: 'Active', color: '#10b981', dot: true },
            { label: 'Member Since', value: joinDate, color: '#60a5fa' },
            { label: 'Auth Method', value: 'Email + Password', color: '#a78bfa' },
          ].map(stat => (
            <div key={stat.label} style={{
              background: '#0f1520', border: '1px solid #1e2d45',
              borderRadius: '16px', padding: '1.5rem',
              boxShadow: '0 0 30px rgba(59,130,246,0.04)',
            }}>
              <p style={{ color: '#64748b', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 500, marginBottom: '0.75rem' }}>
                {stat.label}
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                {stat.dot && <span style={{ width: 8, height: 8, borderRadius: '50%', background: stat.color, boxShadow: `0 0 8px ${stat.color}`, display: 'inline-block' }} />}
                <span style={{ color: stat.color, fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: '1rem' }}>
                  {stat.value}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Profile card */}
        <div style={{
          background: '#0f1520', border: '1px solid #1e2d45',
          borderRadius: '20px', padding: '2rem',
          boxShadow: '0 0 60px rgba(59,130,246,0.05)',
        }}>
          <h2 style={{
            fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: '1.1rem',
            marginBottom: '1.5rem', color: '#e2e8f0',
          }}>Profile Information</h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {[
              { label: 'Full Name', value: profile?.full_name || '—' },
              { label: 'Email Address', value: user.email },
              { label: 'User ID', value: user.id },
              { label: 'Email Verified', value: user.email_confirmed_at ? '✅ Verified' : '⏳ Pending' },
            ].map(row => (
              <div key={row.label} style={{
                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                padding: '1rem 1.25rem',
                background: '#161e2e', borderRadius: '12px',
                border: '1px solid #1e2d45',
                flexWrap: 'wrap', gap: '0.5rem',
              }}>
                <span style={{ color: '#64748b', fontSize: '0.875rem', fontWeight: 500 }}>{row.label}</span>
                <span style={{
                  color: '#cbd5e1', fontSize: '0.875rem',
                  fontFamily: row.label === 'User ID' ? 'monospace' : 'inherit',
                  wordBreak: 'break-all', textAlign: 'right',
                  maxWidth: '280px',
                }}>{row.value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Tech stack badge */}
        <div style={{
          marginTop: '2rem', padding: '1.25rem 1.5rem',
          background: 'rgba(59,130,246,0.06)', border: '1px solid rgba(59,130,246,0.15)',
          borderRadius: '14px', display: 'flex', alignItems: 'center', gap: '1rem',
          flexWrap: 'wrap',
        }}>
          <span style={{ fontSize: '1.25rem' }}>🚀</span>
          <div>
            <p style={{ color: '#93c5fd', fontWeight: 600, fontSize: '0.9rem', fontFamily: 'Syne, sans-serif' }}>
              Powered by Next.js + Supabase + Vercel
            </p>
            <p style={{ color: '#475569', fontSize: '0.8rem', marginTop: '0.2rem' }}>
              Real auth · PostgreSQL database · Deployed live
            </p>
          </div>
        </div>
      </div>
    </main>
  )
}
