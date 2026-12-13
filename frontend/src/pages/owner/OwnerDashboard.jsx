import { useState, useEffect, useMemo, useRef } from 'react'
import {
  collection,
  onSnapshot,
  orderBy,
  query,
} from 'firebase/firestore'
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
} from 'recharts'
import {
  FiSearch,
  FiPrinter,
  FiPlus,
  FiTrash2,
  FiEdit2,
  FiDownload,
  FiCheck,
  FiX,
} from 'react-icons/fi'
import { db } from '../../lib/firebase.js'
import { useAuth } from '../../context/AuthContext.jsx'
import { CATEGORIES, menuItems as defaultMenu } from '../../data/menu.js'
import OwnerLayout from './OwnerLayout.jsx'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'

const ORDER_STATUSES = [
  'New Order',
  'Accepted',
  'Preparing',
  'Ready for Pickup',
  'Out for Delivery',
  'Completed',
  'Cancelled',
]

const STATUS_COLORS = {
  'New Order': '#C89B54',
  Accepted: '#7C8B6F',
  Preparing: '#B08968',
  'Ready for Pickup': '#5F6C55',
  'Out for Delivery': '#8B7B9B',
  Completed: '#2C1E16',
  Cancelled: '#B85C5C',
}

function playNotificationChime() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)()
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = 'sine'
    osc.frequency.setValueAtTime(660, ctx.currentTime)
    osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.15)
    gain.gain.setValueAtTime(0.15, ctx.currentTime)
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.4)
    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.start()
    osc.stop(ctx.currentTime + 0.4)
  } catch {
    // Ignore audio context restrictions
  }
}

export default function OwnerDashboard() {
  const { getToken } = useAuth()
  const [activeTab, setActiveTab] = useState('overview')
  const [orders, setOrders] = useState([])
  const [menu, setMenu] = useState(defaultMenu)
  const [settings, setSettings] = useState({
    cafeName: 'Velvet & Bean',
    address: '12 Church Street, Mysuru, Karnataka',
    phone: '+91 98765 43210',
    openingHours: '07:30',
    closingHours: '18:00',
    weeklyHoliday: 'None',
    isStoreOpen: true,
    deliveryEnabled: true,
    deliveryRadiusKm: 5,
    minOrderAmount: 0,
    taxRate: 5,
    upiId: 'velvetandbean@upi',
  })

  const [orderSearch, setOrderSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')
  const [selectedOrder, setSelectedOrder] = useState(null)
  const [customerSearch, setCustomerSearch] = useState('')
  const [editingItem, setEditingItem] = useState(null)
  const [savingSettings, setSavingSettings] = useState(false)
  const prevOrderCountRef = useRef(0)

  // Request browser notification permission
  useEffect(() => {
    if ('Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission().catch(() => {})
    }
  }, [])

  // Real-time Firestore listener for orders + automatic API polling fallback
  useEffect(() => {
    let unsub = null
    let pollTimer = null

    const fetchFromApi = () => {
      getToken().then((token) => {
        if (!token) return
        fetch(`${API_URL}/api/orders`, {
          headers: { Authorization: `Bearer ${token}` },
        })
          .then((r) => (r.ok ? r.json() : []))
          .then((data) => {
            if (!Array.isArray(data)) return
            if (prevOrderCountRef.current > 0 && data.length > prevOrderCountRef.current) {
              playNotificationChime()
              if ('Notification' in window && Notification.permission === 'granted') {
                new Notification('New Café Order!', {
                  body: `Order #${data[0]?.orderId || ''} received from ${data[0]?.customer?.name || 'Guest'}`,
                })
              }
            }
            prevOrderCountRef.current = data.length
            setOrders(data)
          })
          .catch(() => {})
      })
    }

    if (db) {
      const q = query(collection(db, 'orders'), orderBy('createdAt', 'desc'))
      unsub = onSnapshot(
        q,
        (snapshot) => {
          const list = snapshot.docs.map((d) => ({ docId: d.id, ...d.data() }))
          if (prevOrderCountRef.current > 0 && list.length > prevOrderCountRef.current) {
            playNotificationChime()
            if ('Notification' in window && Notification.permission === 'granted') {
              new Notification('New Café Order!', {
                body: `Order #${list[0]?.orderId || ''} received from ${list[0]?.customer?.name || 'Guest'}`,
              })
            }
          }
          prevOrderCountRef.current = list.length
          setOrders(list)
        },
        () => {
          // If Firestore client rules block direct reads, fall back to backend API polling
          fetchFromApi()
          if (!pollTimer) pollTimer = setInterval(fetchFromApi, 4000)
        }
      )
    } else {
      fetchFromApi()
      pollTimer = setInterval(fetchFromApi, 4000)
    }

    return () => {
      if (unsub) unsub()
      if (pollTimer) clearInterval(pollTimer)
    }
  }, [getToken])

  // Load settings & menu from backend
  useEffect(() => {
    fetch(`${API_URL}/api/settings`)
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => data && setSettings((prev) => ({ ...prev, ...data })))
      .catch(() => {})

    fetch(`${API_URL}/api/menu`)
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => Array.isArray(data) && data.length > 0 && setMenu(data))
      .catch(() => {})
  }, [])

  async function updateOrderStatus(docId, status) {
    const token = await getToken()
    const res = await fetch(`${API_URL}/api/orders/${docId}/status`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ status }),
    })
    if (res.ok) {
      const updated = await res.json()
      setOrders((prev) => prev.map((o) => (o.docId === docId ? updated : o)))
      if (selectedOrder?.docId === docId) setSelectedOrder(updated)
    }
  }

  async function updatePaymentStatus(docId, paymentStatus) {
    const token = await getToken()
    const res = await fetch(`${API_URL}/api/orders/${docId}/payment`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ paymentStatus }),
    })
    if (res.ok) {
      const updated = await res.json()
      setOrders((prev) => prev.map((o) => (o.docId === docId ? updated : o)))
    }
  }

  async function saveMenuItem(e) {
    e.preventDefault()
    const token = await getToken()
    const payload = {
      ...editingItem,
      price: Number(editingItem.price),
      displayOrder: Number(editingItem.displayOrder || 99),
    }

    if (editingItem.isNew) {
      const res = await fetch(`${API_URL}/api/menu`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      })
      if (res.ok) {
        const created = await res.json()
        setMenu((prev) => [...prev, created])
        setEditingItem(null)
      }
    } else {
      const res = await fetch(`${API_URL}/api/menu/${editingItem.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      })
      if (res.ok) {
        const updated = await res.json()
        setMenu((prev) => prev.map((m) => (m.id === updated.id ? updated : m)))
        setEditingItem(null)
      }
    }
  }

  async function deleteMenuItem(id) {
    const token = await getToken()
    const res = await fetch(`${API_URL}/api/menu/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    })
    if (res.ok) {
      setMenu((prev) => prev.filter((m) => m.id !== id))
    }
  }

  async function saveSettings(e) {
    e.preventDefault()
    setSavingSettings(true)
    try {
      const token = await getToken()
      const res = await fetch(`${API_URL}/api/settings`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(settings),
      })
      if (res.ok) {
        const updated = await res.json()
        setSettings(updated)
      }
    } finally {
      setSavingSettings(false)
    }
  }

  // Derived metrics from real orders
  const todayStr = new Date().toISOString().slice(0, 10)
  const todayOrders = useMemo(
    () => orders.filter((o) => (o.createdAt || '').startsWith(todayStr)),
    [orders, todayStr]
  )

  const metrics = useMemo(() => {
    const validToday = todayOrders.filter((o) => o.status !== 'Cancelled')
    const todaySales = validToday.reduce(
      (sum, o) => sum + Number(o.finalAmount ?? o.subtotal ?? 0),
      0
    )
    const pending = orders.filter((o) => o.status === 'New Order' || o.status === 'Accepted').length
    const preparing = orders.filter((o) => o.status === 'Preparing').length
    const completed = orders.filter((o) => o.status === 'Completed').length
    const cancelled = orders.filter((o) => o.status === 'Cancelled').length
    const aov = validToday.length ? Math.round(todaySales / validToday.length) : 0
    return {
      todayCount: todayOrders.length,
      todaySales,
      pending,
      preparing,
      completed,
      cancelled,
      aov,
    }
  }, [orders, todayOrders])

  const statusChartData = useMemo(() => {
    return ORDER_STATUSES.map((st) => ({
      name: st,
      value: orders.filter((o) => o.status === st).length,
    })).filter((d) => d.value > 0)
  }, [orders])

  const salesByDay = useMemo(() => {
    const map = new Map()
    for (const o of orders) {
      if (o.status === 'Cancelled') continue
      const day = (o.createdAt || '').slice(0, 10)
      if (!day) continue
      map.set(day, (map.get(day) || 0) + Number(o.finalAmount ?? o.subtotal ?? 0))
    }
    return Array.from(map.entries())
      .slice(0, 7)
      .reverse()
      .map(([date, sales]) => ({ date: date.slice(5), sales }))
  }, [orders])

  const customers = useMemo(() => {
    const map = new Map()
    for (const o of orders) {
      const phone = o.customer?.phone
      if (!phone) continue
      const cur = map.get(phone) || {
        phone,
        name: o.customer?.name || 'Guest',
        email: o.customer?.email || '',
        totalOrders: 0,
        totalSpent: 0,
        lastOrder: o.createdAt,
      }
      cur.totalOrders += 1
      if (o.status !== 'Cancelled') {
        cur.totalSpent += Number(o.finalAmount ?? o.subtotal ?? 0)
      }
      map.set(phone, cur)
    }
    return Array.from(map.values()).filter(
      (c) =>
        !customerSearch.trim() ||
        c.name.toLowerCase().includes(customerSearch.toLowerCase()) ||
        c.phone.includes(customerSearch)
    )
  }, [orders, customerSearch])

  const filteredOrders = useMemo(() => {
    const q = orderSearch.trim().toLowerCase()
    return orders.filter((o) => {
      const matchStatus = statusFilter === 'All' || o.status === statusFilter
      const matchSearch =
        !q ||
        (o.orderId || '').toLowerCase().includes(q) ||
        (o.customer?.name || '').toLowerCase().includes(q) ||
        (o.customer?.phone || '').includes(q)
      return matchStatus && matchSearch
    })
  }, [orders, orderSearch, statusFilter])

  function exportCsv() {
    const rows = [
      ['Order ID', 'Date', 'Customer', 'Phone', 'Status', 'Payment', 'Total'],
      ...orders.map((o) => [
        o.orderId || o.docId,
        o.createdAt,
        o.customer?.name || '',
        o.customer?.phone || '',
        o.status,
        o.paymentStatus || 'Pending',
        o.finalAmount ?? o.subtotal ?? 0,
      ]),
    ]
    const csv = rows.map((r) => r.join(',')).join('\n')
    const blob = new Blob([csv], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `cafe-orders-${todayStr}.csv`
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <OwnerLayout
      activeTab={activeTab}
      setActiveTab={setActiveTab}
      unreadCount={metrics.pending}
      isStoreOpen={settings.isStoreOpen}
    >
      {/* OVERVIEW */}
      {activeTab === 'overview' && (
        <div className="space-y-8">
          <div className="bg-surface border border-line rounded-3xl p-6 sm:p-8 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-gold-dark mb-1">
                Daily Operations
              </p>
              <h1 className="font-display text-3xl text-ink">
                Welcome back to {settings.cafeName}
              </h1>
              <p className="text-base text-muted font-body mt-1">
                Monitor live orders, track today&apos;s revenue, and manage your café menu in real time.
              </p>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <button
                onClick={() => setActiveTab('orders')}
                className="bg-ink text-cream px-5 py-2.5 rounded-full text-sm font-medium hover:bg-gold hover:text-ink transition-colors"
              >
                Live Orders ({metrics.pending})
              </button>
              <button
                onClick={() => setActiveTab('menu')}
                className="bg-ivory border border-line text-ink px-5 py-2.5 rounded-full text-sm font-medium hover:border-gold transition-colors"
              >
                Manage Menu
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { label: "Today's Orders", value: metrics.todayCount, sub: `${metrics.completed} completed overall`, tint: 'bg-gold-light/60' },
              { label: "Today's Sales", value: `₹${metrics.todaySales}`, sub: 'Gross verified revenue', tint: 'bg-sage-light' },
              { label: 'Active Queue', value: `${metrics.pending} / ${metrics.preparing}`, sub: 'Pending / Preparing', tint: 'bg-[#F1EDF7]' },
              { label: 'Average Order', value: `₹${metrics.aov}`, sub: `${customers.length} total customers`, tint: 'bg-clay-light' },
            ].map((card) => (
              <div
                key={card.label}
                className="bg-surface border border-line rounded-3xl p-6 shadow-sm flex flex-col justify-between"
              >
                <div className="flex items-center justify-between mb-3">
                  <p className="font-mono text-xs uppercase tracking-wider text-muted">
                    {card.label}
                  </p>
                  <span className={`w-3 h-3 rounded-full ${card.tint} border border-line`} />
                </div>
                <p className="font-display text-4xl text-ink">{card.value}</p>
                <p className="text-sm text-muted font-body mt-2">{card.sub}</p>
              </div>
            ))}
          </div>

          <div className="grid lg:grid-cols-2 gap-6">
            <div className="bg-surface border border-line rounded-3xl p-6 shadow-sm">
              <h3 className="font-display text-xl text-ink mb-1">Sales Trend</h3>
              <p className="text-sm text-muted mb-5">Daily revenue in INR</p>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={salesByDay}>
                    <XAxis dataKey="date" stroke="#7A685A" fontSize={13} />
                    <YAxis stroke="#7A685A" fontSize={13} />
                    <Tooltip />
                    <Bar dataKey="sales" fill="#C89B54" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="bg-surface border border-line rounded-3xl p-6 shadow-sm">
              <h3 className="font-display text-xl text-ink mb-1">Order Status Distribution</h3>
              <p className="text-sm text-muted mb-5">Breakdown across all orders</p>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={statusChartData}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      outerRadius={85}
                      label
                    >
                      {statusChartData.map((entry) => (
                        <Cell
                          key={entry.name}
                          fill={STATUS_COLORS[entry.name] || '#C89B54'}
                        />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Recent Orders */}
          <div className="bg-surface border border-line rounded-3xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="font-display text-xl text-ink">Recent Orders</h3>
                <p className="text-sm text-muted">Latest customer tickets</p>
              </div>
              <button
                onClick={() => setActiveTab('orders')}
                className="text-sm font-medium text-gold-dark hover:underline"
              >
                View all →
              </button>
            </div>
            <div className="divide-y divide-line">
              {orders.slice(0, 5).map((o) => (
                <div key={o.docId} className="py-3.5 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-base font-medium text-ink">
                      #{o.orderId} · {o.customer?.name}
                    </p>
                    <p className="text-sm text-muted">
                      {o.items?.map((i) => `${i.qty}× ${i.name}`).join(', ')}
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="font-mono text-base font-semibold text-ink">
                      ₹{o.finalAmount ?? o.subtotal}
                    </p>
                    <span className="inline-block text-xs font-mono px-2.5 py-0.5 rounded-full bg-ivory border border-line text-muted mt-1">
                      {o.status}
                    </span>
                  </div>
                </div>
              ))}
              {orders.length === 0 && (
                <p className="py-6 text-center text-sm text-muted">
                  No orders yet. New customer orders will appear here automatically.
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* LIVE ORDERS */}
      {activeTab === 'orders' && (
        <div className="space-y-5">
          <div className="flex flex-col sm:flex-row gap-3 justify-between">
            <div className="relative flex-1 max-w-sm">
              <FiSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted" size={15} />
              <input
                value={orderSearch}
                onChange={(e) => setOrderSearch(e.target.value)}
                placeholder="Search order ID, customer, phone..."
                className="w-full bg-surface border border-line rounded-full pl-10 pr-4 py-2 text-sm outline-none focus:ring-2 focus:ring-gold"
              />
            </div>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="bg-surface border border-line rounded-full px-4 py-2 text-sm font-mono outline-none"
            >
              <option value="All">All Statuses</option>
              {ORDER_STATUSES.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>

          <div className="bg-surface border border-line rounded-2xl overflow-x-auto shadow-sm">
            <table className="w-full text-left text-sm">
              <thead className="bg-ivory/70 border-b border-line font-mono text-xs uppercase text-muted">
                <tr>
                  <th className="p-4">Order</th>
                  <th className="p-4">Customer</th>
                  <th className="p-4">Items</th>
                  <th className="p-4">Total</th>
                  <th className="p-4">Status</th>
                  <th className="p-4">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {filteredOrders.map((order) => (
                  <tr
                    key={order.docId}
                    className={order.status === 'New Order' ? 'bg-gold-light/40' : ''}
                  >
                    <td className="p-4 font-mono font-semibold">#{order.orderId}</td>
                    <td className="p-4">
                      <p className="font-medium text-ink">{order.customer?.name}</p>
                      <p className="text-xs text-muted">{order.customer?.phone}</p>
                    </td>
                    <td className="p-4 text-xs text-muted">
                      {order.items?.map((i) => `${i.qty}× ${i.name}`).join(', ')}
                    </td>
                    <td className="p-4 font-mono">₹{order.finalAmount ?? order.subtotal}</td>
                    <td className="p-4">
                      <select
                        value={order.status}
                        onChange={(e) => updateOrderStatus(order.docId, e.target.value)}
                        className="bg-cream border border-line rounded-lg px-2.5 py-1.5 text-xs font-mono"
                      >
                        {ORDER_STATUSES.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="p-4">
                      <button
                        onClick={() => setSelectedOrder(order)}
                        className="text-xs font-mono text-gold-dark hover:underline"
                      >
                        View / Print
                      </button>
                    </td>
                  </tr>
                ))}
                {filteredOrders.length === 0 && (
                  <tr>
                    <td colSpan={6} className="p-8 text-center text-muted font-body">
                      No orders match your filter.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* MENU MANAGEMENT */}
      {activeTab === 'menu' && (
        <div className="space-y-5">
          <div className="flex justify-between items-center">
            <p className="text-sm text-muted font-body">{menu.length} products in catalog</p>
            <button
              onClick={() =>
                setEditingItem({
                  isNew: true,
                  name: '',
                  category: 'Coffee Based',
                  price: 40,
                  desc: '',
                  image: '/images/filter-coffee.jpg',
                  available: true,
                  featured: false,
                })
              }
              className="inline-flex items-center gap-2 bg-ink text-cream px-5 py-2.5 rounded-full text-xs font-medium hover:bg-gold hover:text-ink transition-colors"
            >
              <FiPlus size={15} />
              <span>Add Product</span>
            </button>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {menu.map((item) => (
              <div
                key={item.id}
                className="bg-surface border border-line rounded-2xl p-4 flex gap-3.5 items-center"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-16 h-16 rounded-xl object-cover bg-ivory shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <p className="font-display text-base text-ink truncate">{item.name}</p>
                  <p className="font-mono text-xs text-muted">
                    {item.category} · ₹{item.price}
                  </p>
                </div>
                <div className="flex gap-1.5">
                  <button
                    onClick={() => setEditingItem({ ...item, isNew: false })}
                    className="p-2 rounded-lg border border-line hover:border-gold"
                    aria-label={`Edit ${item.name}`}
                  >
                    <FiEdit2 size={14} />
                  </button>
                  <button
                    onClick={() => deleteMenuItem(item.id)}
                    className="p-2 rounded-lg border border-line hover:border-red-400 text-red-700"
                    aria-label={`Delete ${item.name}`}
                  >
                    <FiTrash2 size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* CUSTOMERS */}
      {activeTab === 'customers' && (
        <div className="space-y-4">
          <div className="relative max-w-sm">
            <FiSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted" size={15} />
            <input
              value={customerSearch}
              onChange={(e) => setCustomerSearch(e.target.value)}
              placeholder="Search customer name or phone..."
              className="w-full bg-surface border border-line rounded-full pl-10 pr-4 py-2 text-sm outline-none"
            />
          </div>
          <div className="bg-surface border border-line rounded-2xl overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-ivory/70 border-b border-line font-mono text-xs uppercase text-muted">
                <tr>
                  <th className="p-4">Name</th>
                  <th className="p-4">Phone</th>
                  <th className="p-4">Total Orders</th>
                  <th className="p-4">Total Spent</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {customers.map((c) => (
                  <tr key={c.phone}>
                    <td className="p-4 font-medium">{c.name}</td>
                    <td className="p-4 font-mono text-xs">{c.phone}</td>
                    <td className="p-4 font-mono">{c.totalOrders}</td>
                    <td className="p-4 font-mono">₹{c.totalSpent}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* PAYMENTS & INVOICES */}
      {activeTab === 'payments' && (
        <div className="bg-surface border border-line rounded-2xl overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-ivory/70 border-b border-line font-mono text-xs uppercase text-muted">
              <tr>
                <th className="p-4">Invoice</th>
                <th className="p-4">Customer</th>
                <th className="p-4">Method</th>
                <th className="p-4">Amount</th>
                <th className="p-4">Payment Status</th>
                <th className="p-4">Invoice</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {orders.map((o) => (
                <tr key={o.docId}>
                  <td className="p-4 font-mono">{o.invoiceNumber || `INV-${o.orderId}`}</td>
                  <td className="p-4">{o.customer?.name}</td>
                  <td className="p-4 text-xs">{o.paymentMethod || 'Cash at Counter'}</td>
                  <td className="p-4 font-mono">₹{o.finalAmount ?? o.subtotal}</td>
                  <td className="p-4">
                    <select
                      value={o.paymentStatus || 'Pending'}
                      onChange={(e) => updatePaymentStatus(o.docId, e.target.value)}
                      className="bg-cream border border-line rounded-lg px-2.5 py-1 text-xs font-mono"
                    >
                      {['Pending', 'Paid', 'Failed', 'Refunded'].map((ps) => (
                        <option key={ps} value={ps}>
                          {ps}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td className="p-4">
                    <button
                      onClick={() => setSelectedOrder(o)}
                      className="inline-flex items-center gap-1 text-xs font-mono text-gold-dark hover:underline"
                    >
                      <FiPrinter size={13} />
                      <span>Invoice</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* REPORTS */}
      {activeTab === 'reports' && (
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <h3 className="font-display text-2xl text-ink">Sales &amp; Order Reports</h3>
            <button
              onClick={exportCsv}
              className="inline-flex items-center gap-2 bg-ink text-cream px-5 py-2.5 rounded-full text-xs font-medium hover:bg-gold hover:text-ink transition-colors"
            >
              <FiDownload size={14} />
              <span>Export CSV</span>
            </button>
          </div>
          <div className="grid sm:grid-cols-3 gap-4">
            <div className="bg-surface border border-line rounded-2xl p-5">
              <p className="font-mono text-xs text-muted uppercase">Completed Orders</p>
              <p className="font-display text-3xl mt-2">{metrics.completed}</p>
            </div>
            <div className="bg-surface border border-line rounded-2xl p-5">
              <p className="font-mono text-xs text-muted uppercase">Cancelled Orders</p>
              <p className="font-display text-3xl mt-2">{metrics.cancelled}</p>
            </div>
            <div className="bg-surface border border-line rounded-2xl p-5">
              <p className="font-mono text-xs text-muted uppercase">Gross Sales Today</p>
              <p className="font-display text-3xl mt-2">₹{metrics.todaySales}</p>
            </div>
          </div>
        </div>
      )}

      {/* SETTINGS */}
      {activeTab === 'settings' && (
        <form
          onSubmit={saveSettings}
          className="max-w-2xl bg-surface border border-line rounded-3xl p-6 sm:p-8 space-y-5"
        >
          <div className="flex items-center justify-between p-4 rounded-2xl bg-ivory border border-line">
            <div>
              <p className="font-display text-lg text-ink">Store Status</p>
              <p className="text-xs text-muted">
                Toggle to immediately open or pause customer ordering.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setSettings((s) => ({ ...s, isStoreOpen: !s.isStoreOpen }))}
              className={`px-5 py-2 rounded-full font-mono text-xs font-semibold transition-colors ${
                settings.isStoreOpen
                  ? 'bg-sage text-cream'
                  : 'bg-red-700 text-cream'
              }`}
            >
              {settings.isStoreOpen ? 'STORE OPEN' : 'STORE CLOSED'}
            </button>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-mono uppercase text-muted mb-1">Café Name</label>
              <input
                value={settings.cafeName}
                onChange={(e) => setSettings((s) => ({ ...s, cafeName: e.target.value }))}
                className="w-full bg-cream border border-line rounded-xl px-3.5 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-mono uppercase text-muted mb-1">Tax Rate (%)</label>
              <input
                type="number"
                value={settings.taxRate}
                onChange={(e) => setSettings((s) => ({ ...s, taxRate: Number(e.target.value) }))}
                className="w-full bg-cream border border-line rounded-xl px-3.5 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-mono uppercase text-muted mb-1">UPI ID</label>
              <input
                value={settings.upiId}
                onChange={(e) => setSettings((s) => ({ ...s, upiId: e.target.value }))}
                className="w-full bg-cream border border-line rounded-xl px-3.5 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-mono uppercase text-muted mb-1">Phone</label>
              <input
                value={settings.phone}
                onChange={(e) => setSettings((s) => ({ ...s, phone: e.target.value }))}
                className="w-full bg-cream border border-line rounded-xl px-3.5 py-2 text-sm"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={savingSettings}
            className="inline-flex items-center gap-2 bg-ink text-cream px-7 py-3 rounded-full text-sm font-medium hover:bg-gold hover:text-ink transition-colors"
          >
            <FiCheck size={16} />
            <span>{savingSettings ? 'Saving…' : 'Save Settings'}</span>
          </button>
        </form>
      )}

      {/* ORDER / INVOICE MODAL */}
      {selectedOrder && (
        <div className="fixed inset-0 z-50 bg-ink/40 flex items-center justify-center p-4">
          <div className="bg-surface border border-line rounded-3xl max-w-md w-full p-6 shadow-2xl space-y-4">
            <div className="flex justify-between items-start">
              <div>
                <p className="font-mono text-xs text-gold-dark uppercase">
                  {selectedOrder.invoiceNumber || `INV-${selectedOrder.orderId}`}
                </p>
                <h3 className="font-display text-2xl text-ink">
                  Order #{selectedOrder.orderId}
                </h3>
              </div>
              <button onClick={() => setSelectedOrder(null)} className="text-muted hover:text-ink">
                <FiX size={20} />
              </button>
            </div>
            <div className="text-sm space-y-1 border-y border-line py-3">
              <p><strong>Customer:</strong> {selectedOrder.customer?.name}</p>
              <p><strong>Phone:</strong> {selectedOrder.customer?.phone}</p>
              <p><strong>Payment:</strong> {selectedOrder.paymentMethod} ({selectedOrder.paymentStatus})</p>
            </div>
            <ul className="space-y-1.5 text-sm font-mono">
              {selectedOrder.items?.map((item, i) => (
                <li key={i} className="flex justify-between">
                  <span>{item.qty}× {item.name}</span>
                  <span>₹{item.price * item.qty}</span>
                </li>
              ))}
            </ul>
            <div className="border-t border-line pt-3 flex justify-between font-mono font-semibold">
              <span>Total</span>
              <span>₹{selectedOrder.finalAmount ?? selectedOrder.subtotal}</span>
            </div>
            <button
              onClick={() => window.print()}
              className="w-full bg-ink text-cream py-3 rounded-full text-sm font-medium flex items-center justify-center gap-2 hover:bg-gold hover:text-ink transition-colors"
            >
              <FiPrinter size={15} />
              <span>Print / Save PDF Invoice</span>
            </button>
          </div>
        </div>
      )}

      {/* MENU ITEM EDIT MODAL */}
      {editingItem && (
        <div className="fixed inset-0 z-50 bg-ink/40 flex items-center justify-center p-4">
          <form
            onSubmit={saveMenuItem}
            className="bg-surface border border-line rounded-3xl max-w-md w-full p-6 shadow-2xl space-y-4"
          >
            <div className="flex justify-between items-center">
              <h3 className="font-display text-xl text-ink">
                {editingItem.isNew ? 'Add Product' : 'Edit Product'}
              </h3>
              <button type="button" onClick={() => setEditingItem(null)}>
                <FiX size={20} />
              </button>
            </div>
            <input
              required
              placeholder="Product Name"
              value={editingItem.name}
              onChange={(e) => setEditingItem((p) => ({ ...p, name: e.target.value }))}
              className="w-full bg-cream border border-line rounded-xl px-3.5 py-2 text-sm"
            />
            <div className="grid grid-cols-2 gap-3">
              <select
                value={editingItem.category}
                onChange={(e) => setEditingItem((p) => ({ ...p, category: e.target.value }))}
                className="bg-cream border border-line rounded-xl px-3 py-2 text-sm"
              >
                {CATEGORIES.filter((c) => c !== 'All').map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
              <input
                type="number"
                required
                placeholder="Price (₹)"
                value={editingItem.price}
                onChange={(e) => setEditingItem((p) => ({ ...p, price: e.target.value }))}
                className="bg-cream border border-line rounded-xl px-3.5 py-2 text-sm"
              />
            </div>
            <input
              placeholder="Image URL"
              value={editingItem.image}
              onChange={(e) => setEditingItem((p) => ({ ...p, image: e.target.value }))}
              className="w-full bg-cream border border-line rounded-xl px-3.5 py-2 text-sm"
            />
            <textarea
              rows={2}
              placeholder="Description"
              value={editingItem.desc}
              onChange={(e) => setEditingItem((p) => ({ ...p, desc: e.target.value }))}
              className="w-full bg-cream border border-line rounded-xl px-3.5 py-2 text-sm"
            />
            <button
              type="submit"
              className="w-full bg-ink text-cream py-3 rounded-full text-sm font-medium hover:bg-gold hover:text-ink transition-colors"
            >
              Save Product
            </button>
          </form>
        </div>
      )}
    </OwnerLayout>
  )
}
