'use client'
import { createClient } from '../../lib/supabase'
import { useRouter } from 'next/navigation'

export default function LogoutButton() {
  const router = useRouter()

  const handleLogout = async () => {
    const supabase = createClient()
    await supabase.auth.signOut()
    router.push('/')
    router.refresh()
  }

  return (
    <button onClick={handleLogout} style={{
      background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.25)',
      color: '#f87171', padding: '8px 16px', borderRadius: '8px',
      fontSize: '0.85rem', fontWeight: 500, cursor: 'pointer',
      fontFamily: 'DM Sans, sans-serif',
      transition: 'background 0.2s',
    }}
    onMouseEnter={e => e.target.style.background = 'rgba(239,68,68,0.2)'}
    onMouseLeave={e => e.target.style.background = 'rgba(239,68,68,0.1)'}
    >
      Sign Out
    </button>
  )
}
