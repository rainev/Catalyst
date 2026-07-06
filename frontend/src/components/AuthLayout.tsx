import type { ReactNode } from 'react'
import '../pages/auth.css'

// Simple centered card for the auth screens.
export function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="auth">
      <div className="auth__card">{children}</div>
    </div>
  )
}
