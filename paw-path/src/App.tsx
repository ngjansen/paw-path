import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { useAuth }          from '@/hooks/useAuth'
import { useDogs }          from '@/hooks/useDogs'
import { DogsPage }         from '@/pages/DogsPage'
import { ActiveWalkPage }   from '@/pages/ActiveWalkPage'
import { WalkSummaryPage }  from '@/pages/WalkSummaryPage'
import { WalkHistoryPage }  from '@/pages/WalkHistoryPage'
import { NotFoundPage }     from '@/pages/NotFoundPage'

function AppInner() {
  useAuth()
  useDogs()
  return (
    <Routes>
      <Route path="/"             element={<Navigate to="/dogs" replace />} />
      <Route path="/dogs"         element={<DogsPage />} />
      <Route path="/walk/active"  element={<ActiveWalkPage />} />
      <Route path="/walk/summary" element={<WalkSummaryPage />} />
      <Route path="/history"      element={<WalkHistoryPage />} />
      <Route path="*"             element={<NotFoundPage />} />
    </Routes>
  )
}

export function App() {
  return (
    <BrowserRouter>
      <AppInner />
    </BrowserRouter>
  )
}
