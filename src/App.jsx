import { useEffect, useState } from 'react'
import Home from './pages/Home.jsx'
import AdminPage from './pages/Admin.jsx'
import { scrollToTop } from './utils/scroll.js'

/** Tiny hash router: "#/admin" opens the admin panel, anything else the website. */
function useHashRoute() {
  const [route, setRoute] = useState(() =>
    window.location.hash.startsWith('#/admin') ? 'admin' : 'home'
  )

  useEffect(() => {
    const onHashChange = () => {
      const next = window.location.hash.startsWith('#/admin') ? 'admin' : 'home'
      setRoute((prev) => {
        if (prev !== next) scrollToTop()
        return next
      })
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  return route
}

export default function App() {
  const route = useHashRoute()
  return route === 'admin' ? <AdminPage /> : <Home />
}
