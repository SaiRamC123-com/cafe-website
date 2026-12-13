import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Lenis from 'lenis'
import Navbar from './components/Navbar.jsx'
import CartDrawer from './components/CartDrawer.jsx'
import ChatWidget from './components/ChatWidget.jsx'
import Loader from './components/Loader.jsx'
import CustomCursor from './components/CustomCursor.jsx'
import Toast from './components/Toast.jsx'
import BackToTop from './components/BackToTop.jsx'
import Home from './pages/Home.jsx'
import Checkout from './pages/Checkout.jsx'
import OrderTracking from './pages/OrderTracking.jsx'
import OwnerLogin from './pages/owner/OwnerLogin.jsx'
import OwnerDashboard from './pages/owner/OwnerDashboard.jsx'

export default function App() {
  const location = useLocation()
  const isOwnerRoute = location.pathname.startsWith('/owner')

  useEffect(() => {
    if (isOwnerRoute) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return

    const lenis = new Lenis({ duration: 1.1, smoothWheel: true })
    let rafId
    function raf(time) {
      lenis.raf(time)
      rafId = requestAnimationFrame(raf)
    }
    rafId = requestAnimationFrame(raf)
    return () => {
      cancelAnimationFrame(rafId)
      lenis.destroy()
    }
  }, [isOwnerRoute])

  if (isOwnerRoute) {
    return (
      <Routes>
        <Route path="/owner/login" element={<OwnerLogin />} />
        <Route path="/owner" element={<OwnerDashboard />} />
        <Route path="/owner/*" element={<OwnerDashboard />} />
      </Routes>
    )
  }

  return (
    <div className="min-h-screen bg-cream text-ink">
      <Loader />
      <CustomCursor />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/track/:docId" element={<OrderTracking />} />
        <Route path="*" element={<Home />} />
      </Routes>
      <CartDrawer />
      <ChatWidget />
      <Toast />
      <BackToTop />
    </div>
  )
}
