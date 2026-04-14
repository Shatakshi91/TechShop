import { useEffect, useState } from 'react'
import API from '../../utils/axios'
import SellerLayout from '../../components/seller/SellerLayout'
import { PageLoader } from '../../components/common/Loader'
import toast from 'react-hot-toast'

const STATUS_OPTIONS = ['Confirmed','Shipped','Out for Delivery','Delivered','Cancelled']
const SC = {
  Processing:        'bg-yellow-500/10 text-yellow-400 border-yellow-500/20',
  Confirmed:         'bg-blue-500/10 text-blue-400 border-blue-500/20',
  Shipped:           'bg-indigo-500/10 text-indigo-400 border-indigo-500/20',
  'Out for Delivery':'bg-orange-500/10 text-orange-400 border-orange-500/20',
  Delivered:         'bg-green-500/10 text-green-400 border-green-500/20',
  Cancelled:         'bg-red-500/10 text-red-400 border-red-500/20',
}

export default function SellerOrders() {
  const [orders,   setOrders]   = useState([])
  const [loading,  setLoading]  = useState(true)
  const [updating, setUpdating] = useState(null)
  const [expanded, setExpanded] = useState(null)

  useEffect(() => {
    API.get('/orders/seller').then(r => setOrders(r.data.orders)).catch(() => {}).finally(() => setLoading(false))
  }, [])

  const updateStatus = async (orderId, status) => {
    setUpdating(orderId)
    try {
      const res = await API.patch(`/orders/${orderId}/status`, { status })
      setOrders(os => os.map(o => o._id === orderId ? res.data.order : o))
      toast.success(`Marked as ${status} ⚡`)
    } catch (err) {
      toast.error(err.response?.data?.message || 'Update failed')
    } finally { setUpdating(null) }
  }

  return (
    <SellerLayout>
      <div className="space-y-6 page-enter">
        <div>
          <h1 className="font-display text-2xl md:text-3xl font-bold text-white">Orders</h1>
          <p className="text-navy-400 text-sm mt-1 font-mono">{orders.length} total orders</p>
        </div>

        {loading ? <PageLoader/> : orders.length === 0 ? (
          <div className="card text-center py-20 border-navy-700/50">
            <p className="text-5xl mb-4">📦</p>
            <h3 className="font-display text-xl font-bold text-white mb-2">No orders yet</h3>
            <p className="text-navy-400">Orders from buyers will appear here</p>
          </div>
        ) : (
          <div className="space-y-3">
            {orders.map(order => (
              <div key={order._id} className="card overflow-hidden border-navy-700/50 hover:border-cyan-500/10 transition-all">
                {/* Header row */}
                <div
                  className="p-5 flex flex-col sm:flex-row sm:items-center gap-4 cursor-pointer hover:bg-cyan-500/5 transition-colors"
                  onClick={() => setExpanded(expanded === order._id ? null : order._id)}
                >
                  <div className="flex-1 space-y-1.5">
                    <div className="flex items-center gap-3 flex-wrap">
                      <span className="font-mono text-xs text-navy-500 font-semibold">
                        #{order._id.slice(-8).toUpperCase()}
                      </span>
                      <span className={`badge border text-xs ${SC[order.orderStatus] || 'bg-navy-800 text-navy-300 border-navy-600'}`}>
                        {order.orderStatus}
                      </span>
                      <span className={`badge text-xs ${order.paymentStatus === 'Paid' ? 'bg-green-500/10 text-green-400' : 'bg-orange-500/10 text-orange-400'}`}>
                        {order.paymentMethod} · {order.paymentStatus}
                      </span>
                    </div>
                    <p className="text-sm text-navy-200">
                      <span className="font-medium text-white">{order.buyer?.name}</span>
                      <span className="text-navy-500"> · {order.buyer?.email}</span>
                    </p>
                    <p className="text-xs text-navy-500 font-mono">
                      {new Date(order.createdAt).toLocaleDateString('en-IN', { dateStyle: 'medium' })}
                    </p>
                  </div>
                  <div className="flex items-center gap-4 shrink-0">
                    <div className="text-right">
                      <p className="font-bold text-cyan-400 font-mono">₹{order.totalAmount.toLocaleString()}</p>
                      <p className="text-xs text-navy-500">{order.items.length} items</p>
                    </div>
                    <span className={`text-navy-500 text-sm transition-transform duration-200 ${expanded === order._id ? 'rotate-180' : ''}`}>▾</span>
                  </div>
                </div>

                {/* Expanded details */}
                {expanded === order._id && (
                  <div className="border-t border-navy-700/30 p-5 space-y-5 animate-fade-in bg-navy-900/30">
                    {/* Items */}
                    <div>
                      <h3 className="text-xs font-semibold text-navy-400 uppercase tracking-wider mb-3">Order Items</h3>
                      <div className="space-y-2">
                        {order.items.map((item, i) => (
                          <div key={i} className="flex items-center gap-3 bg-navy-800/40 rounded-xl p-3 border border-navy-700/30">
                            <img src={item.image} alt={item.name}
                              className="w-10 h-10 rounded-xl object-cover bg-navy-800 shrink-0"
                              onError={e => e.target.src = 'https://via.placeholder.com/40/0d1b5e/22d3ee?text=⚡'}/>
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-medium text-white line-clamp-1">{item.name}</p>
                              <p className="text-xs text-navy-400 font-mono">₹{item.price.toLocaleString()} × {item.quantity}</p>
                            </div>
                            <p className="font-semibold text-cyan-400 text-sm font-mono shrink-0">
                              ₹{(item.price * item.quantity).toLocaleString()}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Shipping address */}
                    <div className="bg-navy-800/30 border border-navy-700/30 rounded-xl p-4">
                      <h3 className="text-xs font-semibold text-navy-400 uppercase tracking-wider mb-2">Ship to</h3>
                      <p className="text-sm text-white">{order.shippingAddress.fullName} · <span className="text-navy-300">{order.shippingAddress.phone}</span></p>
                      <p className="text-sm text-navy-400">{order.shippingAddress.street}, {order.shippingAddress.city}, {order.shippingAddress.state} – {order.shippingAddress.pincode}</p>
                    </div>

                    {/* Status update */}
                    {order.orderStatus !== 'Delivered' && order.orderStatus !== 'Cancelled' && (
                      <div>
                        <h3 className="text-xs font-semibold text-navy-400 uppercase tracking-wider mb-3">Update Status</h3>
                        <div className="flex flex-wrap gap-2">
                          {STATUS_OPTIONS.map(s => (
                            <button key={s}
                              onClick={() => updateStatus(order._id, s)}
                              disabled={updating === order._id || order.orderStatus === s}
                              className={`px-4 py-1.5 rounded-xl text-xs font-medium border transition-all disabled:opacity-50 ${
                                order.orderStatus === s
                                  ? 'bg-cyan-500 text-navy-950 border-cyan-500'
                                  : 'border-navy-600/50 text-navy-300 hover:border-cyan-500/40 hover:text-cyan-400 hover:bg-cyan-500/10'
                              }`}>
                              {updating === order._id ? '...' : s}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </SellerLayout>
  )
}
