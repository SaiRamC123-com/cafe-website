import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import CartDrawer from './components/CartDrawer.jsx'
import ChatWidget from './components/ChatWidget.jsx'
import Loader from './components/Loader.jsx'
import CustomCursor from './components/CustomCursor.jsx'
import Toast from './components/Toast.jsx'
import BackToTop from './components/BackToTop.jsx'
import Home from './pages/Home.jsx'
import Checkout from './pages/Checkout.jsx'

export default function App() {
  return (
    <div className="min-h-screen bg-cream text-ink">
      <Loader />
      <CustomCursor />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="*" element={<Home />} />
      </Routes>
      <CartDrawer />
      <ChatWidget />
      <Toast />
      <BackToTop />
    </div>
  )
}
