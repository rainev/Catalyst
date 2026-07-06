import { useAuth } from '../context/AuthContext'
import { AuthLayout } from '../components/AuthLayout'

// Simple protected landing page — proves the auth flow end to end.
export default function Home() {
  const { user, logout } = useAuth()

  return (
    <AuthLayout>
      <h2 className="auth__title">You&apos;re in</h2>
      <p className="auth__sub">
        Signed in as <strong>{user?.email}</strong>
        {user?.role === 'admin' && <span className="auth__badge">admin</span>}
      </p>

      <button className="btn" type="button" onClick={() => logout()}>
        Sign out
      </button>
    </AuthLayout>
  )
}
