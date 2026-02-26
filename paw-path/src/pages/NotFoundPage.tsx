import { Link } from 'react-router-dom'

export function NotFoundPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-gray-50 px-4">
      <p className="text-6xl">🐾</p>
      <h1 className="text-2xl font-bold text-gray-800">Page not found</h1>
      <Link to="/dogs" className="text-brand-600 font-semibold hover:underline">
        Go home
      </Link>
    </div>
  )
}
