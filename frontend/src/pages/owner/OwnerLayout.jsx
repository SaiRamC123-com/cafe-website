import { useState } from 'react'
import { Navigate } from 'react-router-dom'
import {
  FiGrid,
  FiShoppingBag,
  FiCoffee,
  FiUsers,
  FiCreditCard,
  FiBarChart2,
  FiSettings,
  FiLogOut,
  FiMenu,
  FiX,
  FiBell,
} from 'react-icons/fi'
import { useAuth } from '../../context/AuthContext.jsx'

const NAV_ITEMS = [
  { id: 'overview', label: 'Overview', icon: FiGrid },
  { id: 'orders', label: 'Live Orders', icon: FiShoppingBag },
  { id: 'menu', label: 'Menu', icon: FiCoffee },
  { id: 'customers', label: 'Customers', icon: FiUsers },
  { id: 'payments', label: 'Payments & Invoices', icon: FiCreditCard },
  { id: 'reports', label: 'Reports', icon: FiBarChart2 },
  { id: 'settings', label: 'Café Settings', icon: FiSettings },
]

export default function OwnerLayout({
  activeTab,
  setActiveTab,
  unreadCount = 0,
  isStoreOpen = true,
  children,
}) {
  const { user, loading, logout } = useAuth()
  const [sidebarOpen, setSidebarOpen] = useState(false)

  if (loading) {
    return (
      <div className="min-h-screen bg-cream flex items-center justify-center font-mono text-sm text-muted">
        Loading owner portal…
      </div>
    )
  }

  if (!user) {
    return <Navigate to="/owner/login" replace />
  }

  return (
    <div className="min-h-screen bg-cream text-ink flex">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 bg-ink/30 z-40 lg:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-50 w-64 bg-surface border-r border-line flex flex-col transition-transform duration-200 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="p-6 border-b border-line flex items-center justify-between">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-gold-dark">
              Owner Console
            </p>
            <h1 className="font-display text-xl text-ink mt-0.5">Velvet &amp; Bean</h1>
          </div>
          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden text-muted hover:text-ink"
            aria-label="Close sidebar"
          >
            <FiX size={20} />
          </button>
        </div>

        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon
            const active = activeTab === item.id
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id)
                  setSidebarOpen(false)
                }}
                className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-body transition-colors ${
                  active
                    ? 'bg-ink text-cream font-medium shadow-sm'
                    : 'text-muted hover:bg-ivory hover:text-ink'
                }`}
              >
                <Icon size={17} />
                <span>{item.label}</span>
              </button>
            )
          })}
        </nav>

        <div className="p-4 border-t border-line space-y-3">
          <div className="px-3 py-2 rounded-xl bg-ivory text-xs font-mono flex items-center justify-between">
            <span className="text-muted">Store</span>
            <span className={isStoreOpen ? 'text-sage-dark font-semibold' : 'text-red-700 font-semibold'}>
              {isStoreOpen ? 'OPEN' : 'CLOSED'}
            </span>
          </div>
          <button
            onClick={logout}
            className="w-full flex items-center gap-2.5 px-4 py-2.5 rounded-xl text-sm font-body text-muted hover:bg-ivory hover:text-ink transition-colors"
          >
            <FiLogOut size={16} />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-30 bg-cream/90 backdrop-blur-md border-b border-line px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-lg border border-line bg-surface"
              aria-label="Open sidebar"
            >
              <FiMenu size={18} />
            </button>
            <h2 className="font-display text-xl text-ink capitalize">
              {NAV_ITEMS.find((i) => i.id === activeTab)?.label || 'Dashboard'}
            </h2>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={() => setActiveTab('orders')}
              className="relative p-2 rounded-full border border-line bg-surface hover:border-gold transition-colors"
              aria-label="New order notifications"
            >
              <FiBell size={17} />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-gold text-ink text-[10px] font-mono font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {unreadCount}
                </span>
              )}
            </button>
            <span className="hidden sm:inline font-mono text-xs text-muted truncate max-w-[180px]">
              {user.email}
            </span>
          </div>
        </header>

        <main className="flex-1 p-6 max-w-7xl w-full mx-auto">{children}</main>
      </div>
    </div>
  )
}
