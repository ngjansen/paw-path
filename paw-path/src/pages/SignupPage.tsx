import { Link } from 'react-router-dom'
import { SignupForm } from '@/components/auth/SignupForm'

export function SignupPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-brand-50 px-4">
      <div className="w-full max-w-sm">
        <div className="mb-8 text-center">
          <div className="text-6xl">🐾</div>
          <h1 className="mt-3 text-3xl font-extrabold text-brand-900">PawPath</h1>
        </div>
        <div className="rounded-3xl bg-white p-6 shadow-lg">
          <h2 className="mb-5 text-xl font-bold text-gray-900">Create account</h2>
          <SignupForm />
        </div>
        <p className="mt-5 text-center text-sm text-gray-500">
          Already have an account?{' '}
          <Link to="/login" className="font-semibold text-brand-600 hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  )
}
