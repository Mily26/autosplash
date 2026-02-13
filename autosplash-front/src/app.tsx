import { useEffect, useMemo, useState } from 'preact/hooks'

import { CarDetail } from './pages/CarDetail'
import { Home } from './pages/Home'
import './app.css'

export function App() {
  const [path, setPath] = useState(window.location.pathname)

  useEffect(() => {
    const handleRouteChange = () => setPath(window.location.pathname)
    window.addEventListener('popstate', handleRouteChange)
    return () => window.removeEventListener('popstate', handleRouteChange)
  }, [])

  const currentCarId = useMemo(() => {
    const matchedRoute = path.match(/^\/auto\/(\d+)$/)
    if (!matchedRoute) {
      return null
    }
    return Number(matchedRoute[1])
  }, [path])

  const navigateTo = (nextPath: string) => {
    if (window.location.pathname === nextPath) {
      return
    }
    window.history.pushState({}, '', nextPath)
    setPath(nextPath)
  }

  if (currentCarId !== null) {
    return <CarDetail carId={currentCarId} onGoHome={() => navigateTo('/')} />
  }

  return <Home onViewCar={(carId) => navigateTo(`/auto/${carId}`)} />
}
