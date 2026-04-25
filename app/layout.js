import './globals.css'

export const metadata = {
  title: 'AuthApp — Round 2',
  description: 'Full-stack authentication with Next.js + Supabase',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
