'use client'
import { useState } from 'react'
import { createClient } from '../../lib/supabase'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

export default function LoginPage() {
  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    const supabase = createClient()
    const { error } = await supabase.auth.signInWithPassword({ email: form.email, password: form.password })
    if (error) { setError(error.message); setLoading(false); return }
    router.push('/dashboard')
    router.refresh()
  }

  return (
    <main style={{
      minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
      background: 'radial-gradient(ellipse at 70% 0%, #0a1628 0%, #080c14 60%)',
      padding: '2rem',
    }}>
      <div style={{ width: '100%', maxWidth: '420px' }}>
        <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
          <Link href="/" style={{
            fontFamily: 'Syne, sans-serif', fontSize: '1.5rem', fontWeight: 800,
            background: 'linear-gradient(135deg, #3b82f6, #06b6d4)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
            textDecoration: 'none', letterSpacing: '-0.02em',
          }}>AuthApp</Link>
          <p style={{ color: '#64748b', fontSize: '0.875rem', marginTop: '0.5rem' }}>
            Welcome back
          </p>
        </div>

        <div style={{
          background: '#0f1520', border: '1px solid #1e2d45',
          borderRadius: '20px', padding: '2rem',
          boxShadow: '0 0 60px rgba(59,130,246,0.06)',
        }}>
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            {['email', 'password'].map((field) => (
              <div key={field}>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 500, color: '#94a3b8', marginBottom: '0.5rem', textTransform: 'capitalize' }}>
                  {field.charAt(0).toUpperCase() + field.slice(1)}
                </label>
                <input
                  type={field === 'password' ? 'password' : 'email'}
                  placeholder={field === 'email' ? 'you@example.com' : '••••••••'}
                  value={form[field]}
                  onChange={e => setForm({ ...form, [field]: e.target.value })}
                  required
                  style={{
                    width: '100%', padding: '12px 16px',
                    background: '#161e2e', border: '1px solid #1e2d45',
                    borderRadius: '10px', color: '#f0f4ff', fontSize: '0.95rem',
                    outline: 'none', transition: 'border-color 0.2s',
                  }}
                  onFocus={e => e.target.style.borderColor = '#3b82f6'}
                  onBlur={e => e.target.style.borderColor = '#1e2d45'}
                />
              </div>
            ))}

            {error && (
              <div style={{
                background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)',
                borderRadius: '8px', padding: '10px 14px',
                color: '#f87171', fontSize: '0.875rem',
              }}>{error}</div>
            )}

            <button type="submit" disabled={loading} style={{
              width: '100%', padding: '13px',
              background: loading ? '#1e3a5f' : 'linear-gradient(135deg, #3b82f6, #0ea5e9)',
              border: 'none', borderRadius: '10px', color: '#fff',
              fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: '1rem',
              cursor: loading ? 'not-allowed' : 'pointer',
              opacity: loading ? 0.7 : 1,
            }}>
              {loading ? 'Signing in...' : 'Sign In →'}
            </button>

            <p style={{ textAlign: 'center', color: '#64748b', fontSize: '0.875rem' }}>
              Don&apos;t have an account?{' '}
              <Link href="/signup" style={{ color: '#60a5fa' }}>Create one</Link>
            </p>
          </form>
        </div>
      </div>
    </main>
  )
}
