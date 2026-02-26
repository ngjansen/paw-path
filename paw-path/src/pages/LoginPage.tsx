import { Link } from 'react-router-dom'
import { LoginForm } from '@/components/auth/LoginForm'

export function LoginPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-brand-50 px-4">
      <div className="w-full max-w-sm">
        <div className="mb-8 text-center">
          <div className="text-6xl">🐾</div>
          <h1 className="mt-3 text-3xl font-extrabold text-brand-900">PawPath</h1>
          <p className="mt-1 text-gray-500">Track every walk with your pup</p>
        </div>
        <div className="rounded-3xl bg-white p-6 shadow-lg">
          <h2 className="mb-5 text-xl font-bold text-gray-900">Sign in</h2>
          <LoginForm />
        </div>
        <p className="mt-5 text-center text-sm text-gray-500">
          No account?{' '}
          <Link to="/signup" className="font-semibold text-brand-600 hover:underline">
            Create one
          </Link>
        </p>
      </div>
    </div>
  )
}
