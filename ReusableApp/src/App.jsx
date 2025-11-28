import { useState } from 'react'
import HomePage from './pages/HomePage'
import DashboardPage from './pages/DashboardPage'

export default function App() {
  const [page, setPage] = useState('home')

  return (
    <div className='min-h-screen bg-gray-100 p-6'>
      {page === 'home' && <HomePage goTo={setPage} />}
      {page === 'dashboard' && <DashboardPage goTo={setPage} />}
    </div>
  )
}
