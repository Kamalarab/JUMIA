import { useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import AnnouncementBar from './AnnouncementBar'
import Header from './Header'
import Footer from './Footer'
import MobileDrawer from './MobileDrawer'
import CategoryNav from './CategoryNav'
import './Layout.css'

export default function Layout() {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false)
  const location = useLocation()
  const isHome = location.pathname === '/'

  return (
    <div className="layout">
      <AnnouncementBar />
      <Header onMenuClick={() => setIsDrawerOpen(true)} />
      <CategoryNav />
      <MobileDrawer isOpen={isDrawerOpen} onClose={() => setIsDrawerOpen(false)} />
      <main className="layout__main">
        <Outlet />
      </main>
      <Footer />
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3000,
          style: {
            borderRadius: 'var(--radius)',
            fontFamily: 'var(--sans)',
            fontSize: '14px',
          },
          success: { iconTheme: { primary: '#22C55E', secondary: '#fff' } },
          error: { iconTheme: { primary: '#EF4444', secondary: '#fff' } },
        }}
      />
    </div>
  )
}
